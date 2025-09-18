import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

import EarthSphere from "./Earth";
import StarField from "./StarsField";

export default function CombinedScene() {
  return (
    <div className="max-w-screen h-screen bg-black">
      <Canvas camera={{ position: [0, 0, 15], fov: 50 }}>
        <ambientLight intensity={2} />
        <directionalLight position={[10, 10, 10]} />
        <pointLight position={[0, 0, 0]} intensity={10} />

        <StarField count={10000} />
        <EarthSphere />

        <EffectComposer>
          <Bloom
            intensity={2}
            kernelSize={1}
            luminanceThreshold={0.1}
            luminanceSmoothing={0.9}
          />
        </EffectComposer>

        <OrbitControls enableDamping={true} />
      </Canvas>
    </div>
  );
}
