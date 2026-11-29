import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Shape } from "three";

const colors = {
  brown: "#A65927",
  dark: "#2E1206",
  green: "#67A02D",
  red: "#DC2427",
  gold: "#FAB40B",
  white: "#FDF7EF",
  cream: "#FBE7CB",
};

function Box({ position, size, color }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.8} />
    </mesh>
  );
}

/* Five-pointed star shape */

const starShape = new Shape();

for (let point = 0; point < 10; point++) {
  const angle = Math.PI / 2 + (point * Math.PI) / 5;
  const radius = point % 2 === 0 ? 1 : 0.45;

  const x = Math.cos(angle) * radius;
  const y = Math.sin(angle) * radius;

  if (point === 0) {
    starShape.moveTo(x, y);
  } else {
    starShape.lineTo(x, y);
  }
}

starShape.closePath();

function Star({ position, size = 0.25, twinkle = false }) {
  const material = useRef();

  useFrame(({ clock }) => {
    if (twinkle && material.current) {
      material.current.emissiveIntensity =
        0.4 + Math.sin(clock.elapsedTime * 3) * 0.3;
    }
  });

  return (
    <mesh position={position} scale={size} castShadow>
      <extrudeGeometry
        args={[
          starShape,
          {
            depth: 0.15,
            bevelEnabled: false,
          },
        ]}
      />

      <meshStandardMaterial
        ref={material}
        color={colors.gold}
        emissive={colors.gold}
        emissiveIntensity={0.2}
        roughness={0.5}
      />
    </mesh>
  );
}

function HangingStar({ position, phase = 0 }) {
  const pivot = useRef();

  useFrame(({ clock }) => {
    if (pivot.current) {
      pivot.current.rotation.z =
        Math.sin(clock.elapsedTime * 1.2 + phase) * 0.1;
    }
  });

  return (
    <group ref={pivot} position={position}>
      <mesh position={[0, -0.28, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.56, 6]} />
        <meshStandardMaterial color={colors.dark} />
      </mesh>

      <Star position={[0, -0.65, 0]} size={0.24} />
    </group>
  );
}

function ChristmasTree({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.2, 0.6, 10]} />
        <meshStandardMaterial color={colors.brown} />
      </mesh>

      <mesh position={[0, 1.1, 0]} castShadow>
        <coneGeometry args={[1.15, 1.5, 8]} />
        <meshStandardMaterial color={colors.green} />
      </mesh>

      <mesh position={[0, 1.8, 0]} castShadow>
        <coneGeometry args={[0.9, 1.3, 8]} />
        <meshStandardMaterial color={colors.green} />
      </mesh>

      <mesh position={[0, 2.4, 0]} castShadow>
        <coneGeometry args={[0.62, 1.2, 8]} />
        <meshStandardMaterial color={colors.green} />
      </mesh>

      <Star position={[0, 3.2, 0]} size={0.28} twinkle />
    </group>
  );
}

/* Closed present with ribbons */

function WrappedPresent({ position, color = colors.red, falling = false }) {
  const present = useRef();

  useFrame(({ clock }) => {
    if (!falling || !present.current) return;

    // Fall, rest, then repeat every six seconds.
    const time = clock.elapsedTime % 6;
    const progress = Math.min(time / 1.5, 1);

    present.current.position.y = position[1] + 3 * (1 - progress) ** 2;

    present.current.rotation.y = 0.4 * (1 - progress);
  });

  return (
    <group ref={present} position={position}>
      <Box position={[0, 0.35, 0]} size={[0.7, 0.7, 0.7]} color={color} />

      <Box position={[0, 0.72, 0]} size={[0.76, 0.08, 0.76]} color={color} />

      <Box
        position={[0, 0.38, 0]}
        size={[0.12, 0.77, 0.78]}
        color={colors.gold}
      />

      <Box
        position={[0, 0.38, 0]}
        size={[0.78, 0.77, 0.12]}
        color={colors.gold}
      />
    </group>
  );
}
function SteamPuff({ offset }) {
  const puff = useRef();
  useFrame(({ clock }) => {
    if (!puff.current) return;
    const progress = (clock.elapsedTime * 0.4 + offset) % 1;
    puff.current.position.y = progress * 0.9;
    puff.current.position.x = Math.sin(clock.elapsedTime + offset * 6) * 0.1;
    puff.current.scale.setScalar(0.8 + progress * 1.5);
    puff.current.material.opacity = (1 - progress) * 0.55;
  });

  return (
    <mesh ref={puff}>
      <sphereGeometry args={[0.06, 8, 8]} />
      <meshStandardMaterial
        color={colors.white}
        transparent
        opacity={0.5}
        depthWrite={false}
      />
    </mesh>
  );
}
function DinnerTable({ position }) {
  return (
    <group position={position}>
      <Box position={[0, 1.15, 0]} size={[2, 0.15, 1.2]} color={colors.brown} />
      {[-0.85, 0.85].flatMap((x) =>
        [-0.45, 0.45].map((z) => (
          <Box
            key={`${x}-${z}`}
            position={[x, 0.55, z]}
            size={[0.12, 1.1, 0.12]}
            color={colors.brown}
          />
        )),
      )}
      <mesh position={[0, 1.27, 0]} receiveShadow>
        <cylinderGeometry args={[0.65, 0.65, 0.07, 24]} />
        <meshStandardMaterial color={colors.white} />
      </mesh>
      <mesh position={[0, 1.52, 0]} scale={[0.5, 0.28, 0.32]} castShadow>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color={colors.brown} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh
            position={[side * 0.3, 1.43, 0.28]}
            scale={[0.18, 0.12, 0.23]}
            castShadow
          >
            <sphereGeometry args={[1, 12, 8]} />
            <meshStandardMaterial color={colors.brown} />
          </mesh>

          <Box
            position={[side * 0.3, 1.43, 0.5]}
            size={[0.08, 0.08, 0.18]}
            color={colors.white}
          />
        </group>
      ))}

      <group position={[0, 1.7, 0]}>
        {[0, 0.33, 0.66].map((offset) => (
          <SteamPuff key={offset} offset={offset} />
        ))}
      </group>
    </group>
  );
}
function RoomDecorations() {
  return (
    <group>
      <ChristmasTree position={[6, 0, -6.65]} />
      <WrappedPresent position={[4.7, 0, -6.5]} />
      <WrappedPresent position={[5.3, 0, -7.3]} color={colors.green} />
      <WrappedPresent position={[6.7, 0, -7.3]} color={colors.cream} />
      <WrappedPresent position={[7.1, 0, -6.2]} falling />
      <DinnerTable position={[-6, 0, -6.6]} />
      <HangingStar position={[-3, 4.8, -7.7]} />
      <HangingStar position={[0, 4.8, -7.7]} phase={1} />
      <HangingStar position={[3, 4.8, -7.7]} phase={2} />
    </group>
  );
}
export default RoomDecorations;
