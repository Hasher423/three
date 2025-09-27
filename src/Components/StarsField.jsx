import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";
import React, { useRef, useMemo } from "react";
import { useInView } from "react-intersection-observer";

/* 🌍 Earth Sphere */
const EarthSphere = () => {
  const meshOfEarth = useRef();
  const { viewport } = useThree();

  const earthTexture = useTexture("/images/lgf.png");

  useFrame(() => {
    if (meshOfEarth.current) {
      meshOfEarth.current.rotation.y += 0.008; // slow rotation
    }
  });

  return (
    <mesh ref={meshOfEarth} scale={Math.min(viewport.width / 15, 1)}>
      <sphereGeometry args={[5, 64, 64]} />
      <meshStandardMaterial map={earthTexture} />
    </mesh>
  );
};

/* ⭐ Optimized Star Field using Points */
const StarField = ({ count = 2000 }) => {
  const pointsRef = useRef();

  // Precompute random star positions once
  const positions = useMemo(() => {
    const spread = 300;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * spread;
      arr[i * 3 + 1] = (Math.random() - 0.5) * spread;
      arr[i * 3 + 2] = (Math.random() - 0.5) * spread - 50;
    }
    return arr;
  }, [count]);

  useFrame(() => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.0005; // super slow galaxy rotation
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.2}
        color="white"
        sizeAttenuation
        transparent
        depthWrite={false}
      />
    </points>
  );
};

/* 🚀 Combined Scene */
export default function EarthScene() {
  const { ref, inView } = useInView({
    threshold: 0.9,
  })
  return (
    <div ref={ref} className="w-full h-screen bg-black">
      {inView && <Canvas camera={{ position: [0, 0, 15], fov: 50 }}>
        {/* Lights */}
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 10]} />

        {/* Objects */}
        <EarthSphere />
        <StarField count={2000} />

        {/* Effects */}
        <EffectComposer>
          <Bloom
            intensity={1.5}
            kernelSize={10}
            luminanceThreshold={0.2}
            luminanceSmoothing={0.9}
          />
        </EffectComposer>

        {/* Controls */}
        {/* <OrbitControls enableZoom={false} /> */}
      </Canvas>}
    </div>
  );
}
