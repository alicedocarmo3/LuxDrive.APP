import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { useRef } from "react";

function CarModel() {
  const { scene } = useGLTF("/models/car.glb");
  return <primitive object={scene} scale={1.5} />;
}

function CarShowcase() {
  const audioRef = useRef(new Audio("/sounds/engine.mp3"));

  const playSound = () => {
    audioRef.current.currentTime = 0;
    audioRef.current.play();
  };

  return (
    <div style={{ height: "80vh" }}>
      <Canvas camera={{ position: [0, 2, 5] }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} />
        <CarModel />
        <OrbitControls enableZoom={false} />
      </Canvas>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button
          onClick={playSound}
          style={{
            padding: "12px 30px",
            background: "white",
            border: "none"
          }}
        >
          Start Engine
        </button>
      </div>
    </div>
  );
}

export default CarShowcase;