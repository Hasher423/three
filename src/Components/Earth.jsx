import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import React from 'react'

const Earth = () => {
  return (
    <div className='absolute m-0 top-0 left-0 w-screen h-screen'>
      <Canvas className='w-full h-full' camera={{ position: [0, 0, 15], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} />
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[5, 64, 64]} />
          <meshStandardMaterial
            color="blue"
            bumpScale={0.3}
            metalness={0.2}
            roughness={1}
          />
        </mesh>
        <OrbitControls />
      </Canvas>
    </div>
  )
}

export default Earth
