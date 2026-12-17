'use client';

import { Component, useEffect, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function Orb({ motion }: { motion: boolean }) {
  const rig = useRef<THREE.Group>(null);
  const sphere = useRef<THREE.Mesh>(null);
  useFrame((state, dt) => {
    if (!motion || !rig.current || !sphere.current) return;
    const t = state.clock.elapsedTime;
    sphere.current.rotation.y += Math.min(dt, .05) * .15;
    sphere.current.rotation.x = Math.sin(t * .35) * .15;
    rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, state.pointer.y * .24, 3, dt);
    rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, state.pointer.x * .35, 3, dt);
    rig.current.position.y = Math.sin(t * .85) * .085;
  });
  return (
    <group ref={rig}>
      <mesh ref={sphere} rotation={[.12, .2, .12]}>
        <icosahedronGeometry args={[1.58, 3]} />
        <meshBasicMaterial color="#6caaff" wireframe transparent opacity={.36} depthWrite={false} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.52, 3]} />
        <meshBasicMaterial color="#10284a" transparent opacity={.30} depthWrite={false} />
      </mesh>
      {[0, 1, 2].map(i => <mesh key={i} rotation={[.65 + i * .55, .45 + i * .6, i * .75]}><torusGeometry args={[1.88 + i * .08, .007, 6, 150]}/><meshBasicMaterial color={i === 1 ? '#98caff' : '#3b82f6'} transparent opacity={.55}/></mesh>)}
      <mesh position={[1.78, .65, .15]}><sphereGeometry args={[.045, 12, 12]}/><meshBasicMaterial color="#b9ddff"/></mesh>
      <mesh position={[-1.05, -1.55, .4]}><sphereGeometry args={[.025, 10, 10]}/><meshBasicMaterial color="#60a5fa"/></mesh>
    </group>
  );
}

export default function HeroScene() {
  const [motion, setMotion] = useState(true);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setMotion(!media.matches);
    update(); media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  if (failed) return null;
  return (
    <div className="scene__canvas">
      <SceneBoundary onFailure={() => setFailed(true)}>
        <Canvas camera={{ position: [0, 0, 6.3], fov: 45 }} dpr={[1, 1.5]} frameloop={motion ? 'always' : 'demand'} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }} fallback={null} onCreated={({ gl }) => { gl.setClearColor('#000000', 0); }}>
          <Orb motion={motion} />
        </Canvas>
      </SceneBoundary>
    </div>
  );
}
