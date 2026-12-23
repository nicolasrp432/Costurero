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
        <div className="w-full h-full flex items-center justify-center bg-[#14120F] border border-[#C8A252]/20 rounded-2xl">
          <div className="text-center px-6">
            <span className="font-tech text-[10px] uppercase tracking-[0.28em] text-[#C8A252]">
              Atelier · Geometría Textil
            </span>
            <p className="font-editorial italic text-2xl text-[#F4EFE6] mt-2">
              Hilo de oro en movimiento
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function SilkThreadSculpture() {
  const groupRef = useRef(null);
  const knotRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (knotRef.current) {
      knotRef.current.rotation.y += delta * 0.22;
      knotRef.current.rotation.x = Math.sin(t * 0.45) * 0.28;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= delta * 0.14;
      outerRingRef.current.rotation.x = Math.PI / 3 + Math.cos(t * 0.35) * 0.15;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y -= delta * 0.3;
      innerRingRef.current.rotation.z = Math.sin(t * 0.5) * 0.35;
    }
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.22;
      const targetY = state.pointer.x * 0.32;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.65}>
        {/* Woven golden silk ribbon */}
        <mesh ref={knotRef}>
          <torusKnotGeometry args={[1.15, 0.22, 180, 28, 2, 3]} />
          <meshPhysicalMaterial
            color="#C8A252"
            metalness={0.86}
            roughness={0.22}
            clearcoat={0.75}
            clearcoatRoughness={0.18}
          />
        </mesh>

        {/* Tailor brass orbital hoop */}
        <mesh ref={outerRingRef}>
          <torusGeometry args={[2.05, 0.018, 16, 120]} />
          <meshStandardMaterial
            color="#E2C686"
            metalness={0.92}
            roughness={0.16}
            emissive="#C8A252"
            emissiveIntensity={0.18}
          />
        </mesh>

        {/* Crimson accent couture ring */}
        <mesh ref={innerRingRef}>
          <torusGeometry args={[1.65, 0.014, 16, 100]} />
          <meshStandardMaterial
            color="#9B2C3C"
            metalness={0.65}
            roughness={0.35}
          />
        </mesh>

        {/* Fine steel sewing needle piercing diagonally */}
        <mesh rotation={[0.4, 0.2, -0.85]}>
          <cylinderGeometry args={[0.015, 0.002, 4.4, 16]} />
          <meshStandardMaterial color="#F4EFE6" metalness={0.95} roughness={0.1} />
        </mesh>
      </Float>

      <Sparkles
        count={48}
        scale={5.5}
        size={1.8}
        speed={0.35}
        opacity={0.55}
        color="#E2C686"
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
          camera={{ position: [0, 0, 5.4], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.55} color="#FFF3DF" />
          <directionalLight position={[5, 6, 5]} intensity={2.2} color="#F7DFA8" />
          <directionalLight position={[-5, -4, 3]} intensity={1.1} color="#8E2B3A" />
          <pointLight position={[0, 2.5, 3]} intensity={1.8} color="#E2C686" />
          <SilkThreadSculpture />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};

export default Atelier3DScene;
