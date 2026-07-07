import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, Environment } from "@react-three/drei";
import * as THREE from "three";

function GlassIcosahedron() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.08;
    meshRef.current.rotation.y += delta * 0.13;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.6, 1]} />
        <MeshTransmissionMaterial
          backside
          samples={6}
          resolution={256}
          transmission={0.95}
          roughness={0.02}
          thickness={0.5}
          ior={1.5}
          chromaticAberration={0.03}
          color="#e8eef4"
        />
      </mesh>

      {/* wireframe overlay */}
      <mesh>
        <icosahedronGeometry args={[1.62, 1]} />
        <meshBasicMaterial
          color="#c0ccd8"
          wireframe
          transparent
          opacity={0.25}
        />
      </mesh>
    </Float>
  );
}

export const Scene = () => {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        width: "55vw",
        height: "90vh",
        zIndex: 0,
        pointerEvents: "none",
        opacity: 0.85,
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <directionalLight position={[-5, -3, -5]} intensity={0.4} color="#dde8ff" />
        <GlassIcosahedron />
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
};
