"use client";

import { useMemo } from "react";
import * as THREE from "three";

/**
 * Low-poly unit-op meshes positioned along a single X-axis "skid" so the
 * camera can pan from feed (negative X) to absorber (positive X).
 *
 * Layout (X coordinates):
 *   -22  feed tanks
 *   -10  reactor
 *     0  distillation column
 *    12  cooling tower
 *    24  absorber tower
 */

const STEEL = "#7d8a99";
const STEEL_DARK = "#3a4452";
const COPPER = "#c97a4a";
const ACCENT_HOT = "#ff7a3d";
const ACCENT_COOL = "#5cd0c5";
const ACCENT_COLD = "#5eaaff";
const ACCENT_WARM = "#ffb347";
const PIPE = "#4a5566";
const GROUND = "#0c1117";

function Pad({ x = 0, z = 0, w = 8, d = 8 }: { x?: number; z?: number; w?: number; d?: number }) {
  return (
    <mesh position={[x, -0.05, z]} receiveShadow>
      <boxGeometry args={[w, 0.1, d]} />
      <meshStandardMaterial color="#11161e" roughness={0.95} metalness={0.05} />
    </mesh>
  );
}

export function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
      <planeGeometry args={[120, 60]} />
      <meshStandardMaterial color={GROUND} roughness={1} />
    </mesh>
  );
}

export function FeedTanks({ x = -22 }: { x?: number }) {
  return (
    <group position={[x, 0, 0]}>
      <Pad w={10} d={10} />
      {[-2.6, 0, 2.6].map((zz, i) => (
        <group key={i} position={[0, 0, zz]}>
          <mesh position={[0, 1.6, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[1.0, 1.0, 3.2, 24]} />
            <meshStandardMaterial color={STEEL} roughness={0.5} metalness={0.6} />
          </mesh>
          {/* domed top */}
          <mesh position={[0, 3.2, 0]} castShadow>
            <sphereGeometry args={[1.0, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color={STEEL} roughness={0.45} metalness={0.7} />
          </mesh>
          {/* manhole / accent ring */}
          <mesh position={[0, 0.05, 0]}>
            <torusGeometry args={[1.0, 0.05, 8, 24]} />
            <meshStandardMaterial color={ACCENT_COLD} emissive={ACCENT_COLD} emissiveIntensity={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function Reactor({ x = -10 }: { x?: number }) {
  return (
    <group position={[x, 0, 0]}>
      <Pad w={9} d={8} />
      {/* horizontal vessel */}
      <mesh position={[0, 2.0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[1.4, 1.4, 5.5, 32]} />
        <meshStandardMaterial color={STEEL_DARK} roughness={0.4} metalness={0.7} />
      </mesh>
      {/* end caps */}
      {[-2.75, 2.75].map((dx, i) => (
        <mesh key={i} position={[dx, 2.0, 0]} castShadow>
          <sphereGeometry args={[1.4, 24, 16]} />
          <meshStandardMaterial color={STEEL_DARK} roughness={0.4} metalness={0.7} />
        </mesh>
      ))}
      {/* legs */}
      {[-2, 2].map((dx, i) => (
        <mesh key={i} position={[dx, 0.7, 0]}>
          <boxGeometry args={[0.25, 1.4, 0.6]} />
          <meshStandardMaterial color="#222831" />
        </mesh>
      ))}
      {/* glowing seam */}
      <mesh position={[0, 2.0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[1.4, 0.05, 8, 48]} />
        <meshStandardMaterial color={ACCENT_HOT} emissive={ACCENT_HOT} emissiveIntensity={1.4} />
      </mesh>
      {/* small stack */}
      <mesh position={[1.6, 4.1, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.22, 2.2, 16]} />
        <meshStandardMaterial color="#2a313a" />
      </mesh>
    </group>
  );
}

export function Column({ x = 0 }: { x?: number }) {
  // Distillation column: tall slim cylinder with tray bands.
  const trayYs = useMemo(() => Array.from({ length: 9 }, (_, i) => 1.2 + i * 0.85), []);
  return (
    <group position={[x, 0, 0]}>
      <Pad w={6} d={6} />
      <mesh position={[0, 5.2, 0]} castShadow>
        <cylinderGeometry args={[0.95, 1.05, 9.4, 32]} />
        <meshStandardMaterial color={STEEL} roughness={0.45} metalness={0.6} />
      </mesh>
      <mesh position={[0, 9.95, 0]} castShadow>
        <sphereGeometry args={[0.95, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={STEEL} roughness={0.45} metalness={0.6} />
      </mesh>
      {/* trays */}
      {trayYs.map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <torusGeometry args={[1.0, 0.04, 8, 32]} />
          <meshStandardMaterial color={ACCENT_WARM} emissive={ACCENT_WARM} emissiveIntensity={0.35} />
        </mesh>
      ))}
      {/* feed nozzle */}
      <mesh position={[1.05, 4.0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.18, 0.18, 1.4, 16]} />
        <meshStandardMaterial color={COPPER} metalness={0.8} roughness={0.3} />
      </mesh>
      {/* condenser block on top */}
      <mesh position={[0, 11.0, 0]}>
        <boxGeometry args={[1.6, 0.5, 1.6]} />
        <meshStandardMaterial color="#2b323d" />
      </mesh>
    </group>
  );
}

export function CoolingTower({ x = 12 }: { x?: number }) {
  // Hyperboloid-ish cooling tower: two truncated cones stacked.
  return (
    <group position={[x, 0, 0]}>
      <Pad w={9} d={9} />
      <mesh position={[0, 2.0, 0]} castShadow>
        <cylinderGeometry args={[2.4, 3.0, 4.0, 32, 1, true]} />
        <meshStandardMaterial color={STEEL} side={THREE.DoubleSide} roughness={0.6} metalness={0.4} />
      </mesh>
      <mesh position={[0, 5.5, 0]} castShadow>
        <cylinderGeometry args={[2.9, 2.4, 3.0, 32, 1, true]} />
        <meshStandardMaterial color={STEEL} side={THREE.DoubleSide} roughness={0.6} metalness={0.4} />
      </mesh>
      {/* fan ring */}
      <mesh position={[0, 7.05, 0]}>
        <torusGeometry args={[2.9, 0.1, 8, 48]} />
        <meshStandardMaterial color={ACCENT_COOL} emissive={ACCENT_COOL} emissiveIntensity={0.6} />
      </mesh>
      {/* faux mist puffs */}
      {[0.2, 0.6, 1.0].map((dy, i) => (
        <mesh key={i} position={[0.2 + i * 0.3, 7.6 + dy * 1.2, -0.1 * i]}>
          <sphereGeometry args={[0.55 + dy * 0.2, 16, 12]} />
          <meshStandardMaterial color="#ffffff" transparent opacity={0.18 - i * 0.04} />
        </mesh>
      ))}
    </group>
  );
}

export function Absorber({ x = 24 }: { x?: number }) {
  // Carbon capture absorber: very tall slim column with a CO2 tag.
  return (
    <group position={[x, 0, 0]}>
      <Pad w={7} d={7} />
      <mesh position={[0, 6.5, 0]} castShadow>
        <cylinderGeometry args={[0.85, 0.95, 12.0, 32]} />
        <meshStandardMaterial color="#3b4654" roughness={0.4} metalness={0.7} />
      </mesh>
      <mesh position={[0, 12.55, 0]}>
        <sphereGeometry args={[0.85, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#3b4654" roughness={0.4} metalness={0.7} />
      </mesh>
      {/* packing bands */}
      {[3.0, 5.5, 8.0, 10.5].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <torusGeometry args={[0.95, 0.06, 8, 32]} />
          <meshStandardMaterial color={ACCENT_COLD} emissive={ACCENT_COLD} emissiveIntensity={0.55} />
        </mesh>
      ))}
      {/* lean / rich amine inlets */}
      <mesh position={[0.95, 4.0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.14, 0.14, 1.2, 16]} />
        <meshStandardMaterial color={COPPER} metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[-0.95, 9.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.14, 0.14, 1.2, 16]} />
        <meshStandardMaterial color={COPPER} metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
}

export function Pipework() {
  // A spine pipe running through the skid at low height.
  return (
    <group>
      <mesh position={[0, 0.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.16, 0.16, 50, 16]} />
        <meshStandardMaterial color={PIPE} metalness={0.6} roughness={0.4} />
      </mesh>
      {/* short risers up to each unit */}
      {[-22, -10, 0, 12, 24].map((x, i) => (
        <mesh key={i} position={[x, 0.9, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 1.2, 16]} />
          <meshStandardMaterial color={PIPE} metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

export function StreamParticles({ count = 60 }: { count?: number }) {
  // Small floating accent dots that suggest steam / flow along the X axis.
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = -28 + Math.random() * 56;
      arr[i * 3 + 1] = 1.5 + Math.random() * 4.5;
      arr[i * 3 + 2] = -3 + Math.random() * 6;
    }
    return arr;
  }, [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={positions.length / 3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        sizeAttenuation
        transparent
        opacity={0.6}
        color="#cfe1ff"
      />
    </points>
  );
}
