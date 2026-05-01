"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import {
  FeedTanks,
  Reactor,
  Column,
  CoolingTower,
  Absorber,
  Pipework,
  Ground,
  StreamParticles,
} from "./units";
import { useScrollProgress } from "@/components/ScrollProvider";
import { lerp } from "@/lib/scroll";

/**
 * Camera anchors per section (matches SECTIONS order in content/site.ts).
 * The camera dollies along X with subtle Y/Z parallax. Each tuple is
 * [position, lookAt].
 */
const ANCHORS: Array<{ pos: [number, number, number]; look: [number, number, number] }> = [
  // HOME — wide establishing shot, slightly elevated
  { pos: [-26, 7.5, 16], look: [-22, 2.5, 0] },
  // ABOUT — feed tanks closeup
  { pos: [-18, 4.5, 10], look: [-16, 2.5, 0] },
  // RESEARCH — reactor
  { pos: [-6, 5.0, 9], look: [-10, 2.2, 0] },
  // PROJECTS — distillation column, look up
  { pos: [4, 6.5, 10], look: [0, 5.5, 0] },
  // WRITING — cooling tower
  { pos: [16, 6.5, 11], look: [12, 4.0, 0] },
  // CONTACT — absorber, slight pull-back
  { pos: [28, 7.5, 14], look: [24, 6.0, 0] },
];

function CameraRig() {
  const { camera } = useThree();
  const { progress } = useScrollProgress();
  const targetPos = useRef(new THREE.Vector3());
  const targetLook = useRef(new THREE.Vector3());
  const currentLook = useRef(new THREE.Vector3(-22, 2.5, 0));

  useFrame((_, dt) => {
    const n = ANCHORS.length;
    const x = Math.min(0.9999, Math.max(0, progress)) * (n - 1);
    const i = Math.floor(x);
    const t = x - i;
    const a = ANCHORS[i];
    const b = ANCHORS[Math.min(n - 1, i + 1)];

    targetPos.current.set(
      lerp(a.pos[0], b.pos[0], t),
      lerp(a.pos[1], b.pos[1], t),
      lerp(a.pos[2], b.pos[2], t),
    );
    targetLook.current.set(
      lerp(a.look[0], b.look[0], t),
      lerp(a.look[1], b.look[1], t),
      lerp(a.look[2], b.look[2], t),
    );

    // Critically damped follow
    const k = 1 - Math.pow(0.001, dt);
    camera.position.lerp(targetPos.current, k);
    currentLook.current.lerp(targetLook.current, k);
    camera.lookAt(currentLook.current);
  });

  return null;
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[-10, 14, 8]}
        intensity={1.05}
        color="#dfe7f5"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-10, 3, 2]} intensity={6} distance={10} color="#ff7a3d" />
      <pointLight position={[12, 6, 2]} intensity={5} distance={10} color="#5cd0c5" />
      <pointLight position={[24, 8, 2]} intensity={5} distance={10} color="#5eaaff" />
    </>
  );
}

function Diorama() {
  return (
    <group>
      <Ground />
      <Pipework />
      <FeedTanks />
      <Reactor />
      <Float speed={1.1} rotationIntensity={0} floatIntensity={0.15}>
        <Column />
      </Float>
      <CoolingTower />
      <Absorber />
      <StreamParticles />
    </group>
  );
}

export default function FlowsheetScene() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [-26, 7.5, 16], fov: 38, near: 0.1, far: 200 }}
    >
      <color attach="background" args={["#07090c"]} />
      <fog attach="fog" args={["#07090c", 28, 90]} />
      <Suspense fallback={null}>
        <Lights />
        <Environment preset="night" />
        <Diorama />
        <CameraRig />
      </Suspense>
    </Canvas>
  );
}
