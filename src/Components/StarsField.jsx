import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";
import React, { useRef, useEffect } from "react";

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

/* ⭐ Star Field */
const StarField = ({ count = 5000 }) => {
  const ref = useRef();
  const dummy = new THREE.Object3D();

  useEffect(() => {
    const spread = 300; // how far stars are spread
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * spread;
      const y = (Math.random() - 0.5) * spread;
      const z = (Math.random() - 0.5) * spread - 20;

      dummy.position.set(x, y, z);
      const scale = Math.random() * 0.2 + 0.05;
      dummy.scale.set(scale, scale, scale);

      dummy.updateMatrix();
      ref.current.setMatrixAt(i, dummy.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  }, [count]);

  useFrame(() => {
    if (ref.current) ref.current.rotation.y += 0.0008; // very slow rotation
  });

  return (
    <instancedMesh ref={ref} args={[null, null, count]}>
      <sphereGeometry args={[0.2, 8, 8]} />
      <meshStandardMaterial
        color="white"
        emissive="white"
        emissiveIntensity={6}
      />
    </instancedMesh>
  );
};

/* 🚀 Combined Scene */
export default function EarthScene() {

  return (
    <div className=" w-full h-screen bg-black">
      <Canvas camera={{ position: [0, 0, 15], fov: 50 }}>
        {/* Lights */}
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 10]} />

        {/* Objects */}
        <EarthSphere />
        <StarField count={3000} />

        {/* Effects */}
        <EffectComposer>
          <Bloom
            intensity={2.5}
            kernelSize={10}
            luminanceThreshold={0.2}
            luminanceSmoothing={0.9}
          />
        </EffectComposer>

        {/* Controls */}
        <OrbitControls
          enableDamping
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 2} // lock vertical up/down
          maxPolarAngle={Math.PI / 2} // lock vertical 
        />
      </Canvas>
    </div>
  );
}
