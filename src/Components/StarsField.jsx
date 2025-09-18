import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useRef, useEffect } from "react";
import { OrbitControls } from "@react-three/drei";

function StarField({ count = 500 }) {
  const ref = useRef();
  const dummy = new THREE.Object3D();
  const { camera } = useThree();

  useEffect(() => {
    const spread = 200; // spread stars over a larger cube volume

    for (let i = 0; i < count; i++) {
      // Distribute stars randomly in a cube volume centered around the camera
      const x = (Math.random() - 0.5) * spread;
      const y = (Math.random() - 0.5) * spread;
      const z = (Math.random() - 0.5) * spread - 10; // shift slightly forward

      dummy.position.set(x, y, z);

      const scale = Math.random() * 0.2 + 0.05;
      dummy.scale.set(scale, scale, scale);

      dummy.updateMatrix();
      ref.current.setMatrixAt(i, dummy.matrix);
    }

    ref.current.instanceMatrix.needsUpdate = true;
  }, [camera, count]);

  useFrame(() =>{
    ref.current.rotation.y += 0.0005
  })

  return (
    <instancedMesh ref={ref} args={[null, null, count]}>
      <sphereGeometry args={[0.2, 8, 8]} />
      <meshStandardMaterial color="white" emissive="white" emissiveIntensity={50} />
    </instancedMesh>
  );
}

export default function StarsField() {
  return (
    <div className="max-w-screen h-screen bg-black">
      <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[0, 0, 0]} intensity={10} />
        <StarField count={10000} />
        <OrbitControls enableDamping={true} />
      </Canvas>
    </div>
  );
}
