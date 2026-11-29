function RussianDoll() {
  return (
    <group>
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.45, 0.45, 0.16, 24]} />
        <meshStandardMaterial color="#A65927" />
      </mesh>
      <mesh position={[0, 0.65, 0]} scale={[0.6, 0.75, 0.5]}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial color="#DC2427" roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.5, 0]}>
        <sphereGeometry args={[0.42, 24, 24]} />
        <meshStandardMaterial color="#DC2427" />
      </mesh>
      <mesh position={[0, 1.52, 0.3]} scale={[0.29, 0.31, 0.13]}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial color="#FECA9D" />
      </mesh>
      <mesh position={[-0.1, 1.57, 0.425]}>
        <sphereGeometry args={[0.025, 12, 12]} />
        <meshStandardMaterial color="#2E1206" />
      </mesh>
      <mesh position={[0.1, 1.57, 0.425]}>
        <sphereGeometry args={[0.025, 12, 12]} />
        <meshStandardMaterial color="#2E1206" />
      </mesh>
      <mesh position={[0, 1.43, 0.425]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[0.075, 0.012, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#2E1206" />
      </mesh>
      <mesh position={[0, 0.64, 0.39]} scale={[0.34, 0.43, 0.12]}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial color="#FDF7EF" />
      </mesh>
      <mesh position={[0, 0.68, 0.52]}>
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
              0.68 + Math.sin(angle) * 0.12,
              0.51,
            ]}
          >
            <sphereGeometry args={[0.065, 12, 12]} />
            <meshStandardMaterial color="#DC2427" />
          </mesh>
        );
      })}
      <mesh position={[0, 0.43, 0.51]}>
        <boxGeometry args={[0.025, 0.25, 0.025]} />
        <meshStandardMaterial color="#67A02D" />
      </mesh>
    </group>
  );
}
const colors = {
  dark: "#2E1206",
  red: "#DC2427",
  green: "#67A02D",
  gold: "#FAB40B",
  brown: "#A65927",
  white: "#FDF7EF",
  cream: "#FBE7CB",
};
function Box({
  at = [0, 0, 0],
  size = [1, 1, 1],
  color = colors.brown,
  rotate = [0, 0, 0],
}) {
  return (
    <mesh position={at} rotation={rotate} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.7} />
    </mesh>
  );
}
function Sphere({ at = [0, 0, 0], size = [1, 1, 1], color = colors.brown }) {
  return (
    <mesh position={at} scale={size} castShadow>
      <sphereGeometry args={[1, 20, 16]} />
      <meshStandardMaterial color={color} roughness={0.7} />
    </mesh>
  );
}
function Cylinder({
  at = [0, 0, 0],
  args = [0.2, 0.2, 1, 20],
  color = colors.brown,
  rotate = [0, 0, 0],
}) {
  return (
    <mesh position={at} rotation={rotate} castShadow>
      <cylinderGeometry args={args} />
      <meshStandardMaterial color={color} roughness={0.7} />
    </mesh>
  );
}
function Guitar() {
  return (
    <group>
      <Sphere at={[0, 0.5, 0]} size={[0.48, 0.55, 0.18]} />
      <Sphere at={[0, 0.95, 0]} size={[0.36, 0.4, 0.18]} />
      <Box at={[0, 1.55, 0]} size={[0.15, 1.1, 0.12]} />
      <Box at={[0, 2.18, 0]} size={[0.25, 0.35, 0.15]} />
      <Cylinder
        at={[0, 0.85, 0.19]}
        args={[0.11, 0.11, 0.02, 20]}
        rotate={[Math.PI / 2, 0, 0]}
        color={colors.dark}
      />
      <Box at={[0, 0.35, 0.19]} size={[0.25, 0.08, 0.04]} color={colors.dark} />
      {[-0.035, 0, 0.035].map((x) => (
        <Box
          key={x}
          at={[x, 1.2, 0.21]}
          size={[0.008, 1.7, 0.008]}
          color={colors.cream}
        />
      ))}
    </group>
  );
}
function TeddyBear() {
  return (
    <group>
      <Sphere at={[0, 0.75, 0]} size={[0.42, 0.55, 0.32]} />
      <Sphere at={[0, 1.45, 0]} size={[0.4, 0.4, 0.35]} />
      {[-1, 1].map((side) => (
        <group key={side}>
          <Sphere at={[side * 0.32, 1.75, 0]} size={[0.16, 0.16, 0.12]} />
          <Sphere at={[side * 0.47, 0.9, 0]} size={[0.18, 0.32, 0.18]} />
          <Sphere at={[side * 0.24, 0.2, 0.14]} size={[0.23, 0.2, 0.28]} />
          <Sphere
            at={[side * 0.13, 1.52, 0.33]}
            size={[0.025, 0.025, 0.025]}
            color={colors.dark}
          />
        </group>
      ))}

      <Sphere
        at={[0, 1.35, 0.33]}
        size={[0.18, 0.13, 0.12]}
        color={colors.cream}
      />
      <Sphere
        at={[0, 1.4, 0.44]}
        size={[0.05, 0.04, 0.03]}
        color={colors.dark}
      />
    </group>
  );
}
function PingPongTable() {
  return (
    <group>
      <Box at={[0, 1, 0]} size={[2.8, 0.1, 1.6]} color={colors.green} />
      {[-1.1, 1.1].flatMap((x) =>
        [-0.6, 0.6].map((z) => (
          <Box
            key={`${x}-${z}`}
            at={[x, 0.5, z]}
            size={[0.1, 1, 0.1]}
            color={colors.dark}
          />
        )),
      )}

      <Box at={[0, 1.23, 0]} size={[0.025, 0.35, 1.65]} color={colors.dark} />
      <Box at={[0, 1.06, 0]} size={[2.8, 0.015, 0.025]} color={colors.white} />
      <Sphere
        at={[0.7, 1.12, 0.3]}
        size={[0.055, 0.055, 0.055]}
        color={colors.white}
      />
    </group>
  );
}
function Laptop() {
  return (
    <group>
      <Box at={[0, 0.07, 0.3]} size={[1.6, 0.12, 1]} color={colors.dark} />
      <group position={[0, 0.68, -0.17]} rotation={[-0.18, 0, 0]}>
        <Box size={[1.6, 1.1, 0.08]} color={colors.dark} />
        <Box at={[0, 0, 0.05]} size={[1.4, 0.9, 0.02]} color={colors.green} />
      </group>
      <Box at={[0, 0.14, 0.2]} size={[1.3, 0.02, 0.45]} color={colors.cream} />
      <Box at={[0, 0.14, 0.64]} size={[0.4, 0.02, 0.2]} color={colors.white} />
    </group>
  );
}
function PlayStation() {
  return (
    <group>
      <Cylinder
        at={[0, 0.06, 0]}
        args={[0.5, 0.5, 0.12, 24]}
        color={colors.dark}
      />
      <Box at={[0, 1.05, 0]} size={[0.45, 1.9, 0.45]} color={colors.dark} />
      {[-1, 1].map((side) => (
        <Box
          key={side}
          at={[side * 0.29, 1.1, 0]}
          size={[0.14, 2.1, 0.55]}
          rotate={[0, 0, side * -0.08]}
          color={colors.white}
        />
      ))}
      <Box
        at={[0.17, 1.1, 0.24]}
        size={[0.025, 1.6, 0.025]}
        color={colors.gold}
      />
    </group>
  );
}
function Books() {
  return (
    <group>
      {[colors.red, colors.green, colors.brown].map((color, i) => (
        <group
          key={color}
          position={[0, 0.12 + i * 0.25, 0]}
          rotation={[0, i * 0.12, 0]}
        >
          <Box at={[0, 0.08, 0]} size={[1.3, 0.04, 0.85]} color={color} />
          <Box at={[0, -0.08, 0]} size={[1.3, 0.04, 0.85]} color={color} />
          <Box at={[-0.63, 0, 0]} size={[0.04, 0.18, 0.85]} color={color} />
          <Box
            at={[0, 0, 0.02]}
            size={[1.22, 0.12, 0.77]}
            color={colors.white}
          />
        </group>
      ))}
    </group>
  );
}
function Printer() {
  return (
    <group>
      <Box at={[0, 0.15, 0]} size={[1.6, 0.3, 1.3]} color={colors.dark} />
      <Box at={[0, 0.33, 0]} size={[1.35, 0.05, 1.05]} color={colors.cream} />
      {[-0.7, 0.7].flatMap((x) =>
        [-0.5, 0.5].map((z) => (
          <Box
            key={`${x}-${z}`}
            at={[x, 1.05, z]}
            size={[0.1, 1.5, 0.1]}
            color={colors.dark}
          />
        )),
      )}
      <Box at={[0, 1.8, 0]} size={[1.6, 0.1, 1.3]} color={colors.dark} />
      <Box at={[0, 1.5, 0]} size={[1.5, 0.1, 0.1]} color={colors.cream} />
      <Box at={[0, 1.3, 0]} size={[0.3, 0.3, 0.3]} color={colors.red} />
      <Cylinder
        at={[0, 0.6, 0]}
        args={[0.25, 0.25, 0.5, 20]}
        color={colors.green}
      />
    </group>
  );
}
function Headphones() {
  return (
    <group>
      <mesh position={[0, 0.45, 0]} castShadow>
        <torusGeometry args={[0.7, 0.08, 8, 32, Math.PI]} />
        <meshStandardMaterial color={colors.dark} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side}>
          <Box
            at={[side * 0.7, 0.3, 0]}
            size={[0.28, 0.6, 0.45]}
            color={colors.dark}
          />
          <Box
            at={[side * 0.7, 0.3, 0.24]}
            size={[0.2, 0.45, 0.04]}
            color={colors.white}
          />
        </group>
      ))}
    </group>
  );
}
function ArtSet() {
  return (
    <group>
      <Box at={[0, 1, 0]} size={[1.1, 1.3, 0.1]} />
      <Box at={[0, 1, 0.065]} size={[1, 1.2, 0.04]} color={colors.white} />

      <Sphere
        at={[0.22, 1.3, 0.1]}
        size={[0.1, 0.1, 0.025]}
        color={colors.gold}
      />
      <Box at={[0, 0.65, 0.1]} size={[1, 0.35, 0.02]} color={colors.green} />
      {[-1, 1].map((side) => (
        <Box
          key={side}
          at={[side * 0.3, 0.55, -0.08]}
          size={[0.07, 1.1, 0.08]}
          rotate={[0, 0, side * -0.2]}
        />
      ))}
      <Box at={[0.9, 0.2, 0.15]} size={[0.8, 0.4, 0.5]} color={colors.red} />
      {[colors.red, colors.green, colors.gold].map((color, i) => (
        <group key={color}>
          <Box at={[0.65 + i * 0.2, 0.65, 0.15]} size={[0.04, 0.5, 0.04]} />
          <Box
            at={[0.65 + i * 0.2, 0.95, 0.15]}
            size={[0.08, 0.14, 0.05]}
            color={color}
          />
        </group>
      ))}
    </group>
  );
}
function Lego() {
  return (
    <group>
      <Box at={[0, 0.25, 0]} size={[1.6, 0.5, 0.9]} color={colors.red} />
      {[-0.5, 0, 0.5].flatMap((x) =>
        [-0.23, 0.23].map((z) => (
          <Cylinder
            key={`${x}-${z}`}
            at={[x, 0.55, z]}
            args={[0.16, 0.16, 0.12, 16]}
            color={colors.red}
          />
        )),
      )}
    </group>
  );
}
function Chocolates() {
  return (
    <group>
      <Box at={[0, 0.12, 0]} size={[1.8, 0.24, 1.3]} color={colors.gold} />
      <Box at={[0, 0.26, 0]} size={[1.65, 0.06, 1.15]} color={colors.dark} />
      {[-0.5, 0, 0.5].flatMap((x) =>
        [-0.35, 0, 0.35].map((z) => (
          <Box key={`${x}-${z}`} at={[x, 0.38, z]} size={[0.35, 0.18, 0.25]} />
        )),
      )}
      <group position={[0, 0.8, -0.7]} rotation={[-0.2, 0, 0]}>
        <Box size={[1.8, 1.3, 0.1]} color={colors.red} />
        <Box at={[0, 0, 0.065]} size={[1.55, 1.05, 0.02]} color={colors.gold} />
      </group>
    </group>
  );
}
const models = {
  "russian-doll": RussianDoll,
  guitar: Guitar,
  "teddy-bear": TeddyBear,
  "ping-pong": PingPongTable,
  laptop: Laptop,
  ps5: PlayStation,
  books: Books,
  "3d-printer": Printer,
  headphones: Headphones,
  "art-set": ArtSet,
  lego: Lego,
  chocolates: Chocolates,
};

function GiftModel({ type, ...props }) {
  const Model = models[type];
  if (!Model) return null;
  return (
    <group {...props}>
      <Model />
    </group>
  );
}
export default GiftModel;
