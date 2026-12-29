import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";
import { ErrorBoundary } from "./ErrorBoundary";

function OrbitalSystem() {
  const rootRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        state.pointer.x * 0.45,
        3.5,
        dt
      );
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        -state.pointer.y * 0.3,
        3.5,
        dt
      );
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.28;
      ringARef.current.rotation.x = Math.PI / 2.3;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y -= dt * 0.22;
      ringBRef.current.rotation.z = Math.PI / 5;
    }
    if (nodesRef.current) {
      nodesRef.current.rotation.y += dt * 0.16;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.22} floatIntensity={0.35}>
      <group ref={rootRef} scale={0.88}>
        {/* Central emerald optical core */}
        <mesh>
          <icosahedronGeometry args={[0.74, 2]} />
          <MeshTransmissionMaterial
            backside
            samples={8}
            resolution={512}
            thickness={0.65}
            roughness={0.08}
            transmission={0.92}
            ior={1.36}
            chromaticAberration={0.03}
            color="#69f9ab"
          />
        </mesh>

        {/* Inner machined dark titanium seed */}
        <mesh>
          <octahedronGeometry args={[0.34, 0]} />
          <meshStandardMaterial color="#111815" metalness={0.96} roughness={0.2} />
        </mesh>

        {/* Orbital rings symbolizing problem -> solution matching */}
        <mesh ref={ringARef}>
          <torusGeometry args={[1.45, 0.016, 20, 140]} />
          <meshStandardMaterial
            color="#42f595"
            metalness={0.85}
            roughness={0.22}
            emissive="#18a358"
            emissiveIntensity={0.45}
          />
        </mesh>

        <mesh ref={ringBRef}>
          <torusGeometry args={[1.82, 0.012, 16, 140]} />
          <meshStandardMaterial color="#d9e3dc" metalness={0.9} roughness={0.28} />
        </mesh>

        {/* 4 orbital nodes matching Innovata's 4-stage cycle */}
        <group ref={nodesRef}>
          {[0, 1, 2, 3].map((i) => {
            const angle = (i / 4) * Math.PI * 2;
            const r = 1.82;
            return (
              <mesh key={i} position={[Math.cos(angle) * r, Math.sin(angle * 2) * 0.25, Math.sin(angle) * r]}>
                <sphereGeometry args={[0.075, 24, 24]} />
                <meshStandardMaterial
                  color="#42f595"
                  emissive="#42f595"
                  emissiveIntensity={0.9}
                  roughness={0.2}
                />
              </mesh>
            );
          })}
        </group>
      </group>
    </Float>
  );
}

export function ReactorCore3D() {
  return (
    <ErrorBoundary
      fallback={
        <div className="emerald-glow flex h-full w-full items-center justify-center border border-[var(--hairline)] font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
          Interactive 3D Core Ready
        </div>
      }
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6.2], fov: 38 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        className="h-full w-full"
      >
        <ambientLight intensity={0.25} />
        <directionalLight position={[4, 5, 4]} intensity={1.8} color="#f1f4ee" />
        <directionalLight position={[-4, -3, -2]} intensity={1.1} color="#42f595" />

        <Environment resolution={256} frames={1}>
          <Lightformer intensity={2.2} position={[0, 5, 3]} scale={[8, 4, 1]} color="#ffffff" />
          <Lightformer intensity={1.8} position={[-6, 1, 2]} rotation={[0, Math.PI / 2, 0]} scale={[6, 3, 1]} color="#42f595" />
          <Lightformer intensity={1.0} position={[6, -2, -2]} rotation={[0, -Math.PI / 2, 0]} scale={[6, 3, 1]} color="#89a89a" />
        </Environment>

        <OrbitalSystem />
      </Canvas>
    </ErrorBoundary>
  );
}
