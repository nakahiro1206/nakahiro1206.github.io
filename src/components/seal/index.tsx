import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import Rain from "./rain";
import { section, sectionLabel, bodyText } from "@/components/app/styles.css";
import { widget, viewport, canvasLayer, controls, triggerButton } from "./styles.css";

const MODEL_URL = "/models/seal-web.glb";
const TRANSITION_MS = 2400;

useGLTF.setDecoderPath("/draco/");
useGLTF.preload(MODEL_URL);

// Linear-space colors — do not run these through sRGB conversion, see seal-integration-v2.md.
// baseColorFactor ships white on both animated materials, so these dry values
// must be applied explicitly (handled below) rather than left to the GLB default.
const DRY_SKIN = {
  color: new THREE.Color().setRGB(0.9, 0.86, 0.78, THREE.NoColorSpace),
  roughness: 0.75,
  clearcoat: 0.05,
  clearcoatRoughness: 0.3,
};
const WET_SKIN = {
  color: new THREE.Color().setRGB(0.17, 0.19, 0.23, THREE.NoColorSpace),
  roughness: 0.12,
  clearcoat: 0.22,
  clearcoatRoughness: 0.03,
};

const DRY_FUR = {
  color: new THREE.Color().setRGB(1, 1, 1, THREE.NoColorSpace),
  roughness: 0.88,
  clearcoat: 0.03,
};
const WET_FUR = {
  color: new THREE.Color().setRGB(0.21, 0.23, 0.27, THREE.NoColorSpace),
  roughness: 0.3,
  clearcoat: 0.1,
};

type SealRefs = {
  furCards: THREE.Mesh | null;
  furMaterial: THREE.MeshPhysicalMaterial | null;
  skinMaterial: THREE.MeshPhysicalMaterial | null;
};

function SealModel({ wetness }: { wetness: number }) {
  const { scene } = useGLTF(MODEL_URL);

  const target = useMemo<SealRefs>(() => {
    let furCards: THREE.Mesh | null = null;
    let furMaterial: THREE.MeshPhysicalMaterial | null = null;
    let skinMaterial: THREE.MeshPhysicalMaterial | null = null;

    scene.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;

      if (obj.name === "Web_Fur_Cards") {
        furCards = obj;
      }

      for (const mat of Array.isArray(obj.material) ? obj.material : [obj.material]) {
        if (mat.name === "Fur_Card_Mat") {
          // alphaMode resets to BLEND on every Blender export; force MASK so
          // the ~6,000 overlapping cards don't depth-sort as transparency.
          mat.transparent = false;
          mat.alphaTest = 0.5;
          mat.depthWrite = true;
          furMaterial = mat as THREE.MeshPhysicalMaterial;
        }
        if (mat.name === "Seal_Web_Skin") {
          skinMaterial = mat as THREE.MeshPhysicalMaterial;
        }
      }
    });

    return { furCards, furMaterial, skinMaterial };
  }, [scene]);

  useEffect(() => {
    const { furCards, furMaterial, skinMaterial } = target;
    const morphAmount = Math.pow(wetness, 0.8);
    const materialAmount = Math.pow(wetness, 1.2);

    if (furCards?.morphTargetDictionary && furCards.morphTargetInfluences) {
      const i = furCards.morphTargetDictionary["fur_wet"];
      if (i !== undefined) {
        furCards.morphTargetInfluences[i] = morphAmount;
      }
    }

    if (skinMaterial) {
      skinMaterial.color.copy(DRY_SKIN.color).lerp(WET_SKIN.color, materialAmount);
      skinMaterial.roughness = THREE.MathUtils.lerp(
        DRY_SKIN.roughness,
        WET_SKIN.roughness,
        materialAmount
      );
      skinMaterial.clearcoat = THREE.MathUtils.lerp(
        DRY_SKIN.clearcoat,
        WET_SKIN.clearcoat,
        materialAmount
      );
      skinMaterial.clearcoatRoughness = THREE.MathUtils.lerp(
        DRY_SKIN.clearcoatRoughness,
        WET_SKIN.clearcoatRoughness,
        materialAmount
      );
    }

    if (furMaterial) {
      furMaterial.color.copy(DRY_FUR.color).lerp(WET_FUR.color, materialAmount);
      furMaterial.roughness = THREE.MathUtils.lerp(
        DRY_FUR.roughness,
        WET_FUR.roughness,
        materialAmount
      );
      furMaterial.clearcoat = THREE.MathUtils.lerp(
        DRY_FUR.clearcoat,
        WET_FUR.clearcoat,
        materialAmount
      );
    }
  }, [target, wetness]);

  return <primitive object={scene} />;
}

// A dark glossy wet seal under warm sunny light contradicts the weather, so
// lighting lerps too: warm bright sun dry, cool dim overcast wet.
const DRY_SUN = { color: new THREE.Color().setRGB(1, 0.93, 0.78, THREE.NoColorSpace), intensity: 1.4 };
const WET_SUN = { color: new THREE.Color().setRGB(0.75, 0.8, 0.9, THREE.NoColorSpace), intensity: 0.5 };
const DRY_AMBIENT = { color: new THREE.Color().setRGB(1, 0.98, 0.92, THREE.NoColorSpace), intensity: 0.5 };
const WET_AMBIENT = { color: new THREE.Color().setRGB(0.6, 0.66, 0.78, THREE.NoColorSpace), intensity: 0.3 };

function SceneLighting({ wetness }: { wetness: number }) {
  const sunRef = useRef<THREE.DirectionalLight>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);

  useEffect(() => {
    const amount = Math.pow(wetness, 1.2);

    if (sunRef.current) {
      sunRef.current.color.copy(DRY_SUN.color).lerp(WET_SUN.color, amount);
      sunRef.current.intensity = THREE.MathUtils.lerp(DRY_SUN.intensity, WET_SUN.intensity, amount);
    }
    if (ambientRef.current) {
      ambientRef.current.color.copy(DRY_AMBIENT.color).lerp(WET_AMBIENT.color, amount);
      ambientRef.current.intensity = THREE.MathUtils.lerp(
        DRY_AMBIENT.intensity,
        WET_AMBIENT.intensity,
        amount
      );
    }
  }, [wetness]);

  return (
    <>
      <ambientLight ref={ambientRef} />
      <directionalLight ref={sunRef} position={[3, 5, 2]} />
    </>
  );
}

type Status = "dry" | "wetting" | "wet";

function SealWidget() {
  const [wetness, setWetness] = useState(0);
  const [status, setStatus] = useState<Status>("dry");
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const animateTo = (from: number, to: number, onDone: () => void) => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / TRANSITION_MS);
      setWetness(from + (to - from) * t);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
        onDone();
      }
    };

    rafRef.current = requestAnimationFrame(step);
  };

  const handleClick = () => {
    if (status === "wetting") return;

    if (status === "wet") {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      setWetness(0);
      setStatus("dry");
      return;
    }

    setStatus("wetting");
    animateTo(0, 1, () => setStatus("wet"));
  };

  const label =
    status === "wet" ? "Reset" : status === "wetting" ? "Raining…" : "Make it rain";

  return (
    <div className={widget}>
      <div className={viewport}>
        <Canvas
          className={canvasLayer}
          camera={{ position: [0, 0.3, 3.2], fov: 40 }}
          gl={{ antialias: true }}
        >
          <SceneLighting wetness={wetness} />
          <Suspense fallback={null}>
            <SealModel wetness={wetness} />
            <Environment preset="studio" />
          </Suspense>
          <Rain wetness={wetness} />
          <OrbitControls enablePan={false} />
        </Canvas>
      </div>

      <div className={controls}>
        <button
          type="button"
          className={triggerButton}
          onClick={handleClick}
          disabled={status === "wetting"}
        >
          {label}
        </button>
      </div>
    </div>
  );
}

export const Seal = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={section} data-animate="section" ref={sectionRef}>
      <p className={sectionLabel}>Hobby Projects</p>
      <p className={bodyText}>
        Seal — a wetness-driven creature built in three.js: morph-target fur, a
        physically based skin material, and a shader-driven rain system, all
        keyed off a single 0–1 value.
      </p>
      {visible && <SealWidget />}
    </section>
  );
};
