import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import React, { useRef } from "react";
import { Bloom, EffectComposer } from "@react-three/postprocessing";

const EarthSphere = () => {
  const meshOfEarth = useRef();
  const { viewport } = useThree(); // gives width/height in world units

  // Load texture from /public/images
  const earthTexture = useTexture("/images/lgf.png");

  // Rotate Earth slowly
  useFrame(() => {
    if (meshOfEarth.current) {
      meshOfEarth.current.rotation.y += 0.008;
    }
  });

  return (
    <mesh ref={meshOfEarth} scale={Math.min(viewport.width / 10, 1)}>
      <sphereGeometry args={[5, 64, 64]} />
      <meshStandardMaterial map={earthTexture} />
    </mesh>
  );
};

const Earth = () => {
  return (
    <div className="absolute top-0 left-0 w-full h-screen m-0">
      <Canvas
        className="w-full h-full"
        camera={{ position: [0, 0, 15], fov: 50 }}
      >
        <ambientLight intensity={2} />
        <directionalLight position={[10, 10, 10]} />
        <EarthSphere />

        <EffectComposer>
          <Bloom
            intensity={2}
            kernelSize={1}
            luminanceThreshold={0.1}
            luminanceSmoothing={0.9}
          />
        </EffectComposer>
        {/* Optional: add controls for better UX */}
        {/* <OrbitControls enableZoom={false} /> */}
      </Canvas>
    </div>
  );
};

export default Earth;
