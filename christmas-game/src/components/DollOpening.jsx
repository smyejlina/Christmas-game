import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { DoubleSide, MathUtils } from "three";

const dollColors = ["#DC2427", "#67A02D", "#FAB40B", "#DC2427", "#67A02D"];
const nDolls = dollColors.length;
const sizeDecr = 0.68;
function BodyHalf({ top, color }) {
  const start = top ? 0 : Math.PI / 2;
  const geometry = [1, 24, 16, 0, Math.PI * 2, start, Math.PI / 2];
  return (
    <group>
      <mesh position={[0, 0.7, 0]} scale={[0.6, 0.7, 0.5]}>
        <sphereGeometry args={geometry} />
        <meshStandardMaterial color={color} side={DoubleSide} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.7, 0.4]} scale={[0.34, 0.43, 0.12]}>
        <sphereGeometry args={geometry} />
        <meshStandardMaterial color="#FDF7EF" side={DoubleSide} />
      </mesh>
    </group>
  );
}
function OpeningDoll({ index, opened, opening, onOpen }) {
  const bottom = useRef();
  const top = useRef();
  const size = sizeDecr ** index;
  const isOpen = index < opened;
  const isActive = index === opened && !opening;
  const color = dollColors[index];
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (bottom.current && top.current) {
      bottom.current.position.x = MathUtils.damp(
        bottom.current.position.x,
        isOpen ? -1.1 : 0,
        7,
        dt,
      );
      bottom.current.rotation.z = MathUtils.damp(
        bottom.current.rotation.z,
        isOpen ? 0.15 : 0,
        7,
        dt,
      );
      top.current.position.x = MathUtils.damp(
        top.current.position.x,
        isOpen ? 1.1 : 0,
        7,
        dt,
      );
      top.current.position.y = MathUtils.damp(
        top.current.position.y,
        isOpen ? 1.2 : 0,
        7,
        dt,
      );
      top.current.rotation.z = MathUtils.damp(
        top.current.rotation.z,
        isOpen ? -0.35 : 0,
        7,
        dt,
      );
    }
  });

  return (
    <group
      scale={size}
      onClick={
        isActive
          ? (event) => {
              event.stopPropagation();
              onOpen();
            }
          : undefined
      }
    >
      <group ref={bottom}>
        <BodyHalf top={false} color={color} />
        <mesh
          position={[0, 0.7, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[1, 0.83, 1]}
        >
          <torusGeometry args={[0.56, 0.025, 8, 32]} />
          <meshStandardMaterial color="#A65927" />
        </mesh>
        <mesh position={[0, 0.45, 0.52]}>
          <sphereGeometry args={[0.075, 12, 12]} />
          <meshStandardMaterial color="#FAB40B" />
        </mesh>
        {[0, 1, 2, 3, 4].map((petal) => {
          const angle = (petal / 5) * Math.PI * 2;
          return (
            <mesh
              key={petal}
              position={[
                Math.cos(angle) * 0.12,
                0.45 + Math.sin(angle) * 0.12,
                0.51,
              ]}
            >
              <sphereGeometry args={[0.06, 12, 12]} />
              <meshStandardMaterial color="#DC2427" />
            </mesh>
          );
        })}
      </group>
      <group ref={top}>
        <BodyHalf top color={color} />
        <mesh position={[0, 1.5, 0]}>
          <sphereGeometry args={[0.42, 24, 20]} />
          <meshStandardMaterial color={color} />
        </mesh>
        <mesh position={[0, 1.52, 0.3]} scale={[0.29, 0.31, 0.13]}>
          <sphereGeometry args={[1, 24, 20]} />
          <meshStandardMaterial color="#FECA9D" />
        </mesh>
        {[-0.1, 0.1].map((x) => (
          <mesh key={x} position={[x, 1.57, 0.425]}>
            <sphereGeometry args={[0.025, 12, 12]} />
            <meshStandardMaterial color="#2E1206" />
          </mesh>
        ))}
        <mesh position={[0, 1.43, 0.425]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.075, 0.012, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#2E1206" />
        </mesh>
      </group>
    </group>
  );
}
function CameraFollow({ opened }) {
  const aimHeight = useRef(0.9);
  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    const index = Math.min(opened, nDolls - 1);
    const size = sizeDecr ** index;
    camera.position.y = MathUtils.damp(camera.position.y, size, 6, dt);
    camera.position.z = MathUtils.damp(camera.position.z, 4 * size, 6, dt);
    aimHeight.current = MathUtils.damp(aimHeight.current, 0.9 * size, 6, dt);
    camera.lookAt(0, aimHeight.current, 0);
  });
  return null;
}
function HiddenTicket() {
  const size = sizeDecr ** (nDolls - 1);
  return (
    <group scale={size} position={[0, 0.55 * size, 0.1 * size]}>
      <mesh>
        <boxGeometry args={[0.78, 0.46, 0.04]} />
        <meshStandardMaterial color="#2E1206" />
      </mesh>
      <mesh position={[0, 0, 0.03]}>
        <boxGeometry args={[0.7, 0.38, 0.02]} />
        <meshStandardMaterial color="#FAB40B" />
      </mesh>
      <mesh position={[0.18, 0, 0.05]}>
        <boxGeometry args={[0.015, 0.38, 0.01]} />
        <meshStandardMaterial color="#2E1206" />
      </mesh>
    </group>
  );
}
function DollOpening({ onRestart }) {
  const [opened, setOpened] = useState(0);
  const [opening, setOpening] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const timer = useRef(null);
  const busy = useRef(false);
  useEffect(() => {
    return () => window.clearTimeout(timer.current);
  }, []);

  function openDoll() {
    if (busy.current || opened >= nDolls) return;
    busy.current = true;
    setOpening(true);
    const nextCount = opened + 1;
    setOpened(nextCount);
    timer.current = window.setTimeout(() => {
      busy.current = false;
      setOpening(false);
      if (nextCount === nDolls) {
        setRevealed(true);
      }
    }, 1100);
  }
  if (revealed) {
    return (
      <main className="doll-opening ticket-screen">
        <h1>You found the hidden gift!</h1>
        <p>A movie ticket was waiting inside the smallest doll.</p>
        <div className="movie-ticket">
          <div className="ticket-main">
            <p className="ticket-label">A CHRISTMAS SURPRISE</p>
            <h2>Movie ticket</h2>
            <p>Enjoy your movie night!</p>
          </div>
          <div className="ticket-stub">ADMIT ONE</div>
        </div>
        <button type="button" className="intro-button" onClick={onRestart}>
          Play again
        </button>
      </main>
    );
  }
  return (
    <main className="doll-opening">
      <h1>Now you’re the friend!</h1>
      <p>
        You’ve received the Russian doll. Open it and discover what’s inside.
      </p>
      <div className="doll-opening-layout">
        <div className="doll-opening-scene">
          <Canvas
            dpr={[1, 1.5]}
            camera={{
              position: [0, 1, 4],
              fov: 40,
              near: 0.01,
              far: 30,
            }}
          >
            <ambientLight intensity={1.4} />
            <directionalLight position={[3, 4, 5]} intensity={2} />
            <CameraFollow opened={opened} />
            {dollColors.map((_, index) => (
              <OpeningDoll
                key={index}
                index={index}
                opened={opened}
                opening={opening}
                onOpen={openDoll}
              />
            ))}
            <HiddenTicket />
          </Canvas>
        </div>
        <div className="doll-opening-panel">
          <h2>What’s inside?</h2>
          <p>Click the doll or use the button to open it.</p>
          <p>
            Layers opened: {opened} / {nDolls}
          </p>
          <button
            type="button"
            className="intro-button"
            onClick={openDoll}
            disabled={opening}
          >
            {opening ? "Opening..." : "Open doll"}
          </button>
        </div>
      </div>
    </main>
  );
}
export default DollOpening;
