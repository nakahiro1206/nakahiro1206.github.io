import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, Environment, Trail, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { sceneWrapper } from "./styles.css";

// Shared scroll progress (0–1) written from window scroll, read in useFrame
const scrollProgress = { current: 0 };

function GlassIcosahedron() {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!meshRef.current || !groupRef.current) return;

    // Base rotation
    meshRef.current.rotation.x += delta * 0.08;
    meshRef.current.rotation.y += delta * 0.13;

    // Scroll-reactive rotation — no translation so object stays centered in canvas
    const s = scrollProgress.current;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      s * Math.PI * 1.5,
      delta * 2.0
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      s * 0.45,
      delta * 1.8
    );
  });

  return (
    <group ref={groupRef}>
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
          <meshBasicMaterial color="#c0ccd8" wireframe transparent opacity={0.25} />
        </mesh>
      </Float>
    </group>
  );
}

function Comet() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * 0.55;
    const rx = 3.0;
    const ryz = 2.3;
    // Tilted elliptical orbit (~63° from equatorial plane)
    const tilt = 1.1;
    ref.current.position.set(
      rx * Math.cos(t),
      ryz * Math.sin(t) * Math.cos(tilt),
      ryz * Math.sin(t) * Math.sin(tilt)
    );
  });

  return (
    <Trail
      width={1.2}
      length={14}
      color={new THREE.Color(3.5, 2.0, 0.4)}
      attenuation={(t) => t * t * t}
    >
      <mesh ref={ref}>
        <sphereGeometry args={[0.07, 8, 8]} />
        <meshStandardMaterial
          color="#ffe8a0"
          emissive="#ffaa22"
          emissiveIntensity={5}
          toneMapped={false}
        />
      </mesh>
    </Trail>
  );
}

export const Scene = () => {
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.current = max > 0 ? window.scrollY / max : 0;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={sceneWrapper}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <directionalLight position={[-5, -3, -5]} intensity={0.4} color="#dde8ff" />
        <GlassIcosahedron />
        <Comet />
        <Sparkles
          count={50}
          scale={5.5}
          size={1.2}
          speed={0.25}
          color="#b8d4f0"
          opacity={0.5}
        />
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
};
