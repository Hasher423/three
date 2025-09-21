import React, { useEffect, useRef } from 'react'
import gsap from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrambleTextPlugin, ScrollTrigger);
const AfterMix = () => {
  const textRef = useRef();
  useEffect(() => {
    gsap.to(textRef.current, {
      scrollTrigger: {
        trigger: textRef.current,
        start: 'top bottom'
      },
      duration: 3,
      scrambleText: {
        text: "CREATIVE IMMERSIVE DYNAMIC EXPERINCES THAT MOVE WITH YOU ! and interactivity using THREE.JS that is more than youR  imagination ! ",
        chars: "lowercase", // "upperCase", "lowerCase", "symbols", or custom string
        speed: 0.7
      }
    });
  }, []);
  return (


    <div className='w-full  h-[600vh] relative   bg-zinc-900 '>
      <div className='flex flex-col md:flex-row'>
        <div
          ref={textRef}
          className='h-screen  uppercase overflow-hidden 
          text-white ] bg-black font-cinzel 
          text-[clamp(2rem,calc(3vw+0.9rem),7rem)] 
          leading-[clamp(2rem,calc(3.5vw+0.5rem),7rem)] md:w-[40%] sticky top-0 '>

        </div>
        <div className='md:w-[60%] h-[600vh] bg-black relative p-3 overflow-hidden '>
          {[
            "https://images.unsplash.com/photo-1749680920901-03fd16468019?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8",
            "https://images.unsplash.com/photo-1659728516023-34bc994a626a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMnx8fGVufDB8fHx8fA%3D%3D",
            "https://images.unsplash.com/photo-1757868484008-9ced4858ca1a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzNXx8fGVufDB8fHx8fA%3D%3D",
            "https://images.unsplash.com/photo-1758220829551-6d02d06798c7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0N3x8fGVufDB8fHx8fA%3D%3D",
            "https://images.unsplash.com/photo-1754663186601-2823b35e9124?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDh8aVVJc25WdGpCMFl8fGVufDB8fHx8fA%3D%3D",
            "https://images.unsplash.com/photo-1488554378835-f7acf46e6c98?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDExfGlVSXNuVnRqQjBZfHxlbnwwfHx8fHw%3D",
            "https://images.unsplash.com/photo-1755963216439-bd77f9690868?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDEyfGlVSXNuVnRqQjBZfHxlbnwwfHx8fHw%3D",
          ].map((url,index) => {
            return (
              <div key={index} className={`w-80  aspect-[28/45] mix-blend-plus-lighter   ${index % 2 === 0? 'md:ml-[50%] 2xl:ml-[70%] ' :''} object-cover  `}>
                <img className='w-full h-full' src={url} alt="" />
              </div>
            )
          })
          
          }
        </div>

      </div>

      <div className='h-screen w-full bg-red-900'>

      </div>

    </div>
  )
}

export default AfterMix