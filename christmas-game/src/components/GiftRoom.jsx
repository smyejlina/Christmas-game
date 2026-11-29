import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PointerLockControls } from "@react-three/drei";
import GiftInspection from "./GiftInspection";
import { gifts } from "../data/gifts";
import RoomDecorations from "./RoomDecorations";
import DollOpening from "./DollOpening";

/* Keyboard and mouse movement */
function Player({ onActiveChange, enabled = true }) {
  const controls = useRef();
  const keys = useRef({});

  useEffect(() => {
    const movementOfKeys = [
      "KeyW",
      "KeyA",
      "KeyS",
      "KeyD",
      "ArrowUp",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
    ];

    function handleKeyDown(event) {
      // is the curon locked in the game screen if not then nothing happens
      if (!controls.current?.isLocked) return;
      //   if didnt click the WASD or arrow then nothing happen
      if (!movementOfKeys.includes(event.code)) return;
      event.preventDefault();
      //   this key is currently pressed
      keys.current[event.code] = true;
    }
    // no keyboard btns clicked
    function handleKeyUp(event) {
      keys.current[event.code] = false;
    }
    function clearKeys() {
      keys.current = {};
    }
    // lusten for keyboard events and go to corresponding functions
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", clearKeys);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", clearKeys);
    };
  }, []);

  useFrame(({ camera }, delta) => {
    if (!enabled || !controls.current?.isLocked) return;
    const pressedKey = keys.current;
    const forward =
      Number(Boolean(pressedKey.KeyW || pressedKey.ArrowUp)) -
      Number(Boolean(pressedKey.KeyS || pressedKey.ArrowDown));
    const sideways =
      Number(Boolean(pressedKey.KeyD || pressedKey.ArrowRight)) -
      Number(Boolean(pressedKey.KeyA || pressedKey.ArrowLeft));
    const length = Math.hypot(forward, sideways) || 1;
    const distance = 3 * Math.min(delta, 0.05);
    controls.current.moveForward((forward / length) * distance);
    controls.current.moveRight((sideways / length) * distance);
    // the user cant go outside of walls
    camera.position.x = Math.max(-7.5, Math.min(7.5, camera.position.x));
    camera.position.z = Math.max(-7.5, Math.min(7.5, camera.position.z));
    camera.position.y = 1.7;
  });

  return (
    <PointerLockControls
      ref={controls}
      selector="#enter-gift-room"
      onLock={() => onActiveChange(true)}
      onUnlock={() => {
        keys.current = {};
        onActiveChange(false);
      }}
    />
  );
}

// Room build
function Block({ position, size, color }) {
  return (
    <mesh position={position} receiveShadow castShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.85} />
    </mesh>
  );
}
function Room({ onInspect }) {
  return (
    <group>
      {/* the floor block */}
      <Block position={[0, -0.1, 0]} size={[16, 0.2, 16]} color="#A65927" />
      {/* Walls */}
      <Block position={[0, 2.5, -8]} size={[16, 5, 0.2]} color="#FEF5E9" />
      <Block position={[0, 2.5, 8]} size={[16, 5, 0.2]} color="#FEF5E9" />
      <Block position={[-8, 2.5, 0]} size={[0.2, 5, 16]} color="#FBE7CB" />
      <Block position={[8, 2.5, 0]} size={[0.2, 5, 16]} color="#FBE7CB" />
      <Block position={[0, 5.1, 0]} size={[16, 0.2, 16]} color="#FDF7EF" />
      {/* all gifts on display to pick */}
      {gifts.map((gift, index) => {
        let position;
        let rotation;

        if (index < 4) {
          position = [-5.5, 0.8, -4.5 + index * 3];
          rotation = Math.PI / 2;
        } else if (index < 8) {
          position = [5.5, 0.8, -4.5 + (index - 4) * 3];
          rotation = -Math.PI / 2;
        } else {
          position = [-3 + (index - 8) * 2, 0.8, -6];
          rotation = 0;
        }
        return (
          <group key={gift.id} position={position} rotation={[0, rotation, 0]}>
            <Block
              position={[0, -0.4, 0]}
              size={[1.8, 0.8, 1.8]}
              color="#FBE7CB"
            />
            <GiftModel
              type={gift.id}
              scale={gift.id === "ping-pong" ? 0.5 : 0.75}
              onClick={(event) => {
                event.stopPropagation();
                onInspect(gift);
              }}
            />
          </group>
        );
      })}
      <RoomDecorations />
    </group>
  );
}
function GiftRoom({ onRestart }) {
  const [active, setActive] = useState(false);
  const [selectedGift, setSelectedGift] = useState(null);
  const [result, setResult] = useState(null);
  //   selecta gift to see
  function inspectGift(gift) {
    if (!document.pointerLockElement) return;

    document.exitPointerLock();
    setSelectedGift(gift);
  }
  //   u lost if fif not pick the russian doll
  function chooseGift(gift) {
    setSelectedGift(null);
    setResult(gift.id === "russian-doll" ? "opening" : "lost");
  }
  if (result === "opening") {
    return <DollOpening onRestart={onRestart} />;
  }
  if (result) {
    return (
      <main className="game-screen">
        <h1>{result === "won" ? "The perfect gift!" : "Game over!"}</h1>
        <p>
          {result === "won"
            ? "You found a gift that matches your friend’s interests!"
            : "That gift wasn’t the right match for your friend."}
        </p>
        <button type="button" className="intro-button" onClick={onRestart}>
          Play again
        </button>
      </main>
    );
  }
  return (
    <section className="gift-room" aria-label="3D gift room">
      <div className="room-hud">
        <h1>The gift room</h1>
        <p>
          WASD to walk · Mouse to look · Click an object to inspect · Escape to
          release the mouse
        </p>
        <button
          id="enter-gift-room"
          type="button"
          className="intro-button"
          hidden={active || selectedGift !== null}
        >
          Enter room
        </button>
      </div>
      <div
        className="room-crosshair"
        hidden={!active || selectedGift !== null}
        aria-hidden="true"
      >
        {" "}
        +
      </div>
      <div className="room-view">
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{
            position: [0, 1.7, 6],
            rotation: [0, 0, 0],
            fov: 65,
          }}
        >
          <color attach="background" args={["#FEF5E9"]} />
          <ambientLight intensity={1.2} />
          <pointLight position={[0, 4.5, 0]} intensity={100} decay={2} />
          <directionalLight position={[4, 4, 3]} intensity={1.5} castShadow />
          <Room onInspect={inspectGift} />
          <Player onActiveChange={setActive} enabled={selectedGift === null} />
        </Canvas>
      </div>
      {selectedGift && (
        <GiftInspection
          gift={selectedGift}
          onClose={() => setSelectedGift(null)}
          onChoose={chooseGift}
        />
      )}
    </section>
  );
}
export default GiftRoom;
import GiftModel from "./GiftModel";
