import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, ContactShadows } from "@react-three/drei";
import { Suspense } from "react";

function CarModel() {
  const { scene } = useGLTF(
    "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/CesiumMilkTruck/glTF-Binary/CesiumMilkTruck.glb"
  );

  return <primitive object={scene} scale={0.6} position={[0, -1, 0]} />;
}

export default function LuxuryCar3D() {
  return (
    <div style={{ height: "600px", background: "#000" }}>
      <Canvas camera={{ position: [0, 2, 8], fov: 45 }}>
        <Suspense fallback={null}>
          
          {/* Luz forte */}
          <ambientLight intensity={1.5} />
          <directionalLight position={[5, 10, 5]} intensity={3} />

          <CarModel />

          {/* Sombra suave */}
          <ContactShadows
            position={[0, -1.4, 0]}
            opacity={0.4}
            scale={10}
            blur={2}
          />

          <OrbitControls
            enableZoom={false}
            autoRotate
            autoRotateSpeed={0.8}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}