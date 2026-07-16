"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* One persistent 3D environment behind the entire page. The hero's AI core,
   a tall particle field, and holographic shards all live in a single scene
   that shifts with scroll, so every section shares one connected world. */

function scrollProgress() {
  const el = document.documentElement;
  const max = el.scrollHeight - el.clientHeight;
  return max > 0 ? el.scrollTop / max : 0;
}

function SceneRig({
  reduced,
  children,
}: {
  reduced: boolean;
  children: React.ReactNode;
}) {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current || reduced) return;
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      state.pointer.x * 0.05,
      2,
      delta,
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -state.pointer.y * 0.035,
      2,
      delta,
    );
  });

  return <group ref={group}>{children}</group>;
}

/* The hero's AI core — anchored over the hero's right column and glued to
   page scroll, so it leaves the viewport like any other page content. */
function HeroCore({ reduced }: { reduced: boolean }) {
  const anchor = useRef<THREE.Group>(null);
  const lean = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const ringC = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (anchor.current) {
      // Track the hero's right column; rise out of view as the page scrolls.
      anchor.current.position.x = state.viewport.width * 0.26;
      anchor.current.position.y =
        (window.scrollY / window.innerHeight) * state.viewport.height +
        (reduced ? 0 : Math.sin(t * 0.7) * 0.16);
    }

    if (reduced) return;

    if (lean.current) {
      lean.current.rotation.y = THREE.MathUtils.damp(
        lean.current.rotation.y,
        state.pointer.x * 0.35,
        2,
        delta,
      );
      lean.current.rotation.x = THREE.MathUtils.damp(
        lean.current.rotation.x,
        -state.pointer.y * 0.25,
        2,
        delta,
      );
    }
    if (core.current) {
      core.current.rotation.y += delta * 0.25;
      core.current.rotation.x += delta * 0.07;
      core.current.scale.setScalar(1 + Math.sin(t * 1.4) * 0.03);
    }
    if (shell.current) shell.current.rotation.y -= delta * 0.12;
    if (ringA.current) ringA.current.rotation.z += delta * 0.18;
    if (ringB.current) ringB.current.rotation.z -= delta * 0.12;
    if (ringC.current) ringC.current.rotation.z += delta * 0.07;
  });

  return (
    <group ref={anchor}>
      <group ref={lean}>
        <mesh ref={core}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#0e7490"
            emissive="#22d3ee"
            emissiveIntensity={0.45}
            metalness={0.85}
            roughness={0.25}
            flatShading
          />
        </mesh>

        <mesh ref={shell} scale={1.45}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.16} />
        </mesh>

        <mesh ref={ringA} rotation={[Math.PI / 2.15, 0, 0]}>
          <torusGeometry args={[1.9, 0.012, 12, 128]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.5} />
        </mesh>
        <mesh ref={ringB} rotation={[Math.PI / 2.6, 0.55, 0]}>
          <torusGeometry args={[2.3, 0.008, 12, 128]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.35} />
        </mesh>
        <mesh ref={ringC} rotation={[1.95, -0.5, 0.35]}>
          <torusGeometry args={[2.6, 0.006, 12, 128]} />
          <meshBasicMaterial color="#67e8f9" transparent opacity={0.22} />
        </mesh>
      </group>
    </group>
  );
}

function DriftField({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);

  const positions = useMemo(() => {
    const count = 480;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 24;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 32;
      arr[i * 3 + 2] = -2 - Math.random() * 8;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!group.current || reduced) return;
    group.current.position.y = THREE.MathUtils.damp(
      group.current.position.y,
      scrollProgress() * 14,
      2.5,
      delta,
    );
    group.current.rotation.y += delta * 0.008;
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.03}
          color="#7dd3fc"
          transparent
          opacity={0.4}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

type ShardSpec = {
  geo: "ico" | "octa" | "ring";
  position: [number, number, number];
  scale: number;
  speed: number;
  rise: number;
  color: string;
  opacity: number;
};

const SHARDS: ShardSpec[] = [
  { geo: "ico", position: [-6.5, -3, -4], scale: 0.9, speed: 0.14, rise: 7, color: "#22d3ee", opacity: 0.16 },
  { geo: "octa", position: [6.5, -7, -5], scale: 1.2, speed: 0.1, rise: 10, color: "#3b82f6", opacity: 0.14 },
  { geo: "ring", position: [-5.5, -13, -6], scale: 2.2, speed: 0.08, rise: 15, color: "#22d3ee", opacity: 0.28 },
  { geo: "ico", position: [7.5, -16, -4], scale: 0.65, speed: 0.2, rise: 18, color: "#67e8f9", opacity: 0.18 },
  { geo: "ring", position: [6, -22, -7], scale: 1.6, speed: 0.11, rise: 24, color: "#3b82f6", opacity: 0.24 },
  { geo: "octa", position: [-7.5, -25, -5], scale: 1.0, speed: 0.13, rise: 27, color: "#22d3ee", opacity: 0.15 },
];

function Shard({ geo, position, scale, speed, rise, color, opacity }: ShardSpec) {
  const ref = useRef<THREE.Mesh>(null);
  const [, y0] = position;

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.position.y = y0 + scrollProgress() * rise;
    ref.current.rotation.x += delta * speed;
    ref.current.rotation.y += delta * speed * 0.7;
  });

  return (
    <mesh ref={ref} position={position} scale={scale}>
      {geo === "ico" ? (
        <icosahedronGeometry args={[1, 0]} />
      ) : geo === "octa" ? (
        <octahedronGeometry args={[1, 0]} />
      ) : (
        <torusGeometry args={[1, 0.015, 12, 96]} />
      )}
      <meshBasicMaterial
        color={color}
        wireframe={geo !== "ring"}
        transparent
        opacity={opacity}
      />
    </mesh>
  );
}

export default function BackdropScene({
  reduced,
  core = false,
}: {
  reduced: boolean;
  core?: boolean;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 50 }}
      dpr={[1, 1.5]}
      frameloop={reduced ? "demand" : "always"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[6, 4, 6]} intensity={60} color="#22d3ee" />
      <pointLight position={[-6, -3, 4]} intensity={38} color="#3b82f6" />
      <SceneRig reduced={reduced}>
        {core && <HeroCore reduced={reduced} />}
        <DriftField reduced={reduced} />
        {SHARDS.map((shard, i) => (
          <Shard key={i} {...shard} />
        ))}
      </SceneRig>
    </Canvas>
  );
}
