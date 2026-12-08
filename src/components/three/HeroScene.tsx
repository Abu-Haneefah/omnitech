"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Jewel() {
  const group = useRef<THREE.Group>(null);
  const frame = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 1.25); shape.lineTo(1.25, 0); shape.lineTo(0, -1.25); shape.lineTo(-1.25, 0); shape.closePath();
    const hole = new THREE.Path();
    hole.moveTo(0, .88); hole.lineTo(.88, 0); hole.lineTo(0, -.88); hole.lineTo(-.88, 0); hole.closePath();
    shape.holes.push(hole);
    return new THREE.ExtrudeGeometry(shape, { depth: .16, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: .045, bevelThickness: .04 });
  }, []);
  const star = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, .66); shape.quadraticCurveTo(.09, .09, .66, 0); shape.quadraticCurveTo(.09, -.09, 0, -.66); shape.quadraticCurveTo(-.09, -.09, -.66, 0); shape.quadraticCurveTo(-.09, .09, 0, .66);
    return new THREE.ExtrudeGeometry(shape, { depth: .13, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: .035, bevelThickness: .035 });
  }, []);
  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    group.current.rotation.y = Math.sin(clock.elapsedTime * .34) * .2 + pointer.x * .15;
    group.current.rotation.x = -pointer.y * .12;
    group.current.position.y = Math.sin(clock.elapsedTime * .8) * .08;
  });
  return <group ref={group} rotation={[0, -.18, 0]}>
    <mesh geometry={frame} castShadow><meshPhysicalMaterial color="#d6b56e" metalness={.82} roughness={.2} clearcoat={1} clearcoatRoughness={.13}/></mesh>
    <mesh geometry={star} position={[0, 0, .16]}><meshPhysicalMaterial color="#f1e2bc" emissive="#a98640" emissiveIntensity={.28} metalness={.7} roughness={.2} clearcoat={1}/></mesh>
  </group>;
}

function Satellites() {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => { if (group.current) group.current.rotation.z = clock.elapsedTime * .055; });
  return <group ref={group}>{Array.from({ length: 6 }, (_, i) => {
    const angle = (i / 6) * Math.PI * 2;
    const radius = i % 2 ? 2.3 : 1.9;
    return <mesh key={i} position={[Math.cos(angle) * radius, Math.sin(angle) * radius, i % 2 ? -.12 : .18]} rotation={[0, 0, Math.PI / 4]}>
      <octahedronGeometry args={[i % 2 ? .08 : .055, 0]}/><meshStandardMaterial color={i % 2 ? "#f1e2bc" : "#d6b56e"} metalness={.8} roughness={.28} emissive="#80642e" emissiveIntensity={.35}/>
    </mesh>;
  })}</group>;
}

export default function HeroScene() {
  return <div className="scene-canvas" aria-hidden="true"><Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 6], fov: 40 }} gl={{ alpha: true, antialias: true }}>
    <ambientLight intensity={1.25}/><directionalLight position={[-3, 4, 5]} intensity={3.2} color="#fff1ce"/><pointLight position={[3, -2, 4]} intensity={18} color="#d6b56e"/><pointLight position={[-3, 0, -2]} intensity={12} color="#8a6a32"/>
    <Float speed={1.2} rotationIntensity={.08} floatIntensity={.18}><Jewel/></Float><Satellites/><Sparkles count={100} scale={5.8} size={2} speed={.18} color="#e4c783" opacity={.68}/>
  </Canvas></div>;
}
