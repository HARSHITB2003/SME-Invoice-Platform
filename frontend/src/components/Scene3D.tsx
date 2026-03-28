'use client';
import { Canvas } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';

function FloatingCard() {
  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
      <mesh rotation={[0.4, -0.4, 0]}>
        <boxGeometry args={[3, 4, 0.1]} />
        <meshPhysicalMaterial 
          color="#6366f1"
          roughness={0.2}
          metalness={0.8}
          transparent={true}
          opacity={0.8}
        />
      </mesh>
    </Float>
  );
}

export default function Scene3D() {
    return (
        <Canvas camera={{ position: [0, 0, 8] }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <FloatingCard />
            <Environment preset="city" />
        </Canvas>
    )
}
