'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, Sparkles, Environment } from '@react-three/drei';
import * as THREE from 'three';

function NodoSculpture() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Seguimiento suave del cursor + rotación base
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.6 + t * 0.25,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.4,
        0.05
      );
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.4;
    if (ring2Ref.current) ring2Ref.current.rotation.x = -t * 0.35;
  });

  return (
    <Float speed={2.2} rotationIntensity={0.4} floatIntensity={0.9}>
      <group ref={groupRef}>
        {/* Núcleo de cristal 3D */}
        <mesh>
          <icosahedronGeometry args={[1.45, 0]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={0.6}
            chromaticAberration={0.15}
            anisotropy={0.3}
            distortion={0.2}
            distortionScale={0.2}
            temporalDistortion={0.1}
            ior={1.45}
            color="#00B4D8"
            roughness={0.12}
          />
        </mesh>

        {/* Estructura wireframe interna */}
        <mesh scale={1.03}>
          <icosahedronGeometry args={[1.45, 0]} />
          <meshStandardMaterial
            color="#00D285"
            wireframe
            emissive="#00D285"
            emissiveIntensity={0.6}
          />
        </mesh>

        {/* Anillo orbital Cian */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[2.2, 0.025, 16, 100]} />
          <meshStandardMaterial
            color="#00B4D8"
            emissive="#00B4D8"
            emissiveIntensity={1.5}
          />
        </mesh>

        {/* Anillo orbital Esmeralda */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
          <torusGeometry args={[2.55, 0.02, 16, 100]} />
          <meshStandardMaterial
            color="#00D285"
            emissive="#00D285"
            emissiveIntensity={1.3}
          />
        </mesh>

        {/* Nodos satélites brillantes */}
        <mesh position={[2.2, 0, 0]}>
          <sphereGeometry args={[0.14, 24, 24]} />
          <meshStandardMaterial color="#00D285" emissive="#00D285" emissiveIntensity={2} />
        </mesh>
        <mesh position={[-1.8, 1.3, 0.6]}>
          <sphereGeometry args={[0.11, 24, 24]} />
          <meshStandardMaterial color="#00B4D8" emissive="#00B4D8" emissiveIntensity={2} />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroScene3D() {
  return (
    <div className="h-[380px] w-full sm:h-[460px]">
      <Canvas camera={{ position: [0, 0, 6.2], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.6} />
        <pointLight position={[6, 6, 6]} intensity={2.5} color="#00B4D8" />
        <pointLight position={[-6, -4, 4]} intensity={2} color="#00D285" />
        <Environment preset="city" />
        <NodoSculpture />
        <Sparkles count={45} scale={6} size={2} speed={0.4} color="#00D285" />
      </Canvas>
    </div>
  );
}