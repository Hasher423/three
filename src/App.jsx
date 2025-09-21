import { Stars } from '@react-three/drei'
import React, { useEffect } from 'react'
import StarsField from './Components/StarsField'
import TextImg from './Components/TextImg'
import useLenis from './Components/UseLenis'
import CursorTrail from './Components/CursorTrial'



const App = () => {
    useLenis()
  return (
    <div className=''>
      {/* <StarsField /> */}
      {/* <Mixtext /> */}
      <TextImg />
      <CursorTrail />
    </div>
  )
}

export default App