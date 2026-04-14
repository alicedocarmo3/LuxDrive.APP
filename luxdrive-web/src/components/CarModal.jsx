import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { Suspense } from "react";

function CarModel({ sound }) {
  const { scene } = useGLTF(
    "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/CesiumMilkTruck/glTF-Binary/CesiumMilkTruck.glb"
  );

  const audio = new Audio(sound);

  return (
    <primitive
      object={scene}
      scale={0.6}
      position={[0, -1, 0]}
      onClick={() => audio.play()}
    />
  );
}

export default function CarModal({ car, onClose }) {
  return (
    <div className="modal">
      <button className="close-btn" onClick={onClose}>
        ×
      </button>

      <div className="modal-content">
        <div className="modal-3d">
          <Canvas camera={{ position: [0, 2, 8] }}>
            <Suspense fallback={null}>
              <ambientLight intensity={1.5} />
              <directionalLight position={[5, 10, 5]} intensity={3} />
              <CarModel sound={car.sound} />
              <OrbitControls enableZoom={false} autoRotate />
            </Suspense>
          </Canvas>
        </div>

        <div className="modal-info">
          <h1>{car.name}</h1>
          <p>Year: {car.year}</p>
          <p>Power: {car.power}</p>
          <p>0-100 km/h: 2.6s</p>
          <p>Top Speed: 330 km/h</p>
        </div>
      </div>
    </div>
  );
}