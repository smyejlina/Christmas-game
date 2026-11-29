import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Center } from "@react-three/drei";
import GiftModel from "./GiftModel";
//
function GiftRotate({ type }) {
  const model = useRef();
  useFrame((_, delta) => {
    if (model.current) {
      // roattegift
      model.current.rotation.y += Math.min(delta, 0.05) * 0.4;
    }
  });
  return (
    <group ref={model}>
      <Center>
        <GiftModel type={type} />
      </Center>
    </group>
  );
}

function GiftInspection({ gift, onClose, onChoose }) {
  const dialog = useRef();

  useEffect(() => {
    const element = dialog.current;

    // if gift clicked the show the diplay
    if (!element.open) {
      element.showModal();
    }
    return () => {
      if (element.open) element.close();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="gift-inspection"
      aria-labelledby="inspection-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <button
        type="button"
        className="inspection-close"
        aria-label="Close inspection"
        onClick={onClose}
        autoFocus
      >
        ×
      </button>
      <div className="inspection-layout">
        <div className="inspection-preview">
          <Canvas camera={{ position: [0, 0, 5], fov: 40 }}>
            <ambientLight intensity={1.5} />
            <directionalLight position={[3, 4, 5]} intensity={2} />
            <GiftRotate type={gift.id} />
          </Canvas>
        </div>
        <div className="inspection-details">
          <h2 id="inspection-title">{gift.name}</h2>
          <p>Does this gift match your friend’s interests?</p>
          <p>Choosing this gift is your final decision.</p>
          <button
            type="button"
            className="intro-button"
            onClick={() => onChoose(gift)}
          >
            Choose gift
          </button>
        </div>
      </div>
    </dialog>
  );
}
export default GiftInspection;
