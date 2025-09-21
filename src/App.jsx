import { Stars } from '@react-three/drei'
import React, { useEffect } from 'react'
import StarsField from './Components/StarsField'
import Mixtext from './Components/Mixtext'
import AfterMix from './Components/AfterMix'
import useLenis from './Components/UseLenis'



const App = () => {
    useLenis()
  return (
    <div>
      <StarsField />
      {/* <Mixtext /> */}
      <AfterMix />
    </div>
  )
}

export default App