import React, { Component, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex items-center justify-center bg-[#F3EFE6] rounded-2xl border border-[#17211E]/10">
          <p className="font-editorial italic text-2xl text-[#17211E]">
            Hilo y puntada en equilibrio
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function DaylightThreadSculpture() {
  const groupRef = useRef(null);
  const knotRef = useRef(null);
  const hoopRef = useRef(null);
  const bobbinRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (knotRef.current) {
      knotRef.current.rotation.y += delta * 0.25;
      knotRef.current.rotation.x = Math.sin(t * 0.45) * 0.24;
    }
    if (hoopRef.current) {
      hoopRef.current.rotation.z -= delta * 0.16;
      hoopRef.current.rotation.x = Math.PI / 3 + Math.cos(t * 0.35) * 0.14;
    }
    if (bobbinRef.current) {
      bobbinRef.current.rotation.y -= delta * 0.35;
    }
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.25;
      const targetY = state.pointer.x * 0.35;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.6} rotationIntensity={0.22} floatIntensity={0.55}>
        {/* Terracotta spun silk ribbon */}
        <mesh ref={knotRef}>
          <torusKnotGeometry args={[1.1, 0.22, 180, 28, 2, 3]} />
          <meshPhysicalMaterial
            color="#B85334"
            metalness={0.28}
            roughness={0.32}
            clearcoat={0.6}
            clearcoatRoughness={0.25}
          />
        </mesh>

        {/* Deep Pine embroidery hoop ring */}
        <mesh ref={hoopRef}>
          <torusGeometry args={[2.0, 0.03, 18, 120]} />
          <meshStandardMaterial color="#1E352F" metalness={0.45} roughness={0.35} />
        </mesh>

        {/* Warm Brass accent hoop */}
        <mesh ref={bobbinRef} rotation={[0.5, 0.4, 0]}>
          <torusGeometry args={[1.62, 0.018, 16, 100]} />
          <meshStandardMaterial color="#C79A3E" metalness={0.85} roughness={0.2} />
        </mesh>

        {/* Polished tailor's sewing needle */}
        <mesh rotation={[0.35, 0.15, -0.8]}>
          <cylinderGeometry args={[0.018, 0.003, 4.3, 16]} />
          <meshStandardMaterial color="#4A5552" metalness={0.95} roughness={0.12} />
        </mesh>
      </Float>

      <Sparkles
        count={36}
        scale={5}
        size={2.1}
        speed={0.3}
        opacity={0.45}
        color="#B85334"
      />
    </group>
  );
}

const Atelier3DScene = ({ className = '' }) => {
  return (
    <WebGLErrorBoundary>
      <div className={`relative w-full h-full ${className}`}>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 5.2], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.95} color="#FFFDF8" />
          <directionalLight position={[5, 7, 5]} intensity={2.1} color="#FFF3E0" />
          <directionalLight position={[-5, -3, 4]} intensity={1.0} color="#E9C48B" />
          <pointLight position={[0, 2, 4]} intensity={1.2} color="#FFFFFF" />
          <DaylightThreadSculpture />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};

export default Atelier3DScene;
