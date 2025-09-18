import { Stars } from '@react-three/drei'
import React from 'react'
import StarsField from './Components/StarsField'
import Earth from './Components/Earth'
import AfterEarth from './Components/AfterEarth'


const App = () => {
  return (
    <div>
      <StarsField />
      <Earth />
      <AfterEarth />
    </div>
  )
}

export default App