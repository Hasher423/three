import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrambleTextPlugin, ScrollTrigger);

const Mixtext = () => {
  const textRef = useRef(null);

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
    <div className="relative  ">
      <div
        className="sticky top-0 uppercase overflow-hidden w-full 
    text-white ] bg-black font-cinzel 
    text-[clamp(2rem,calc(4vw+0.9rem),7rem)] 
    leading-[clamp(2rem,calc(4vw+0.9rem),7rem)]"
        ref={textRef}
      >
      </div>

      <div className="min-h-[200vh] w-full bg-black ">
        <h1 className="absolute text-white leading-[clamp(2rem,calc(4vw+0.9rem),7rem)] top-[55%] z-50  font-extrabold text-[clamp(2rem,calc(4vw+0.9rem),7rem)] bg-black  mix-blend-difference uppercase pointer-events-none" > VISIBLE FRONT TEXT </h1>
        



        <div className=" grid grid-cols-1 md:grid-cols-3  bg-black  mix-blend-difference top-[60%] w-full gap-3 absolute">
          {
            [
              'https://images.unsplash.com/photo-1750564042970-27123995da1b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyfHx8ZW58MHx8fHx8'
              , 'https://plus.unsplash.com/premium_photo-1669234305308-c2658f1fbf12?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0NXx8fGVufDB8fHx8fA%3D%3D', 'https://plus.unsplash.com/premium_photo-1664439520356-6b3c7d54ae42?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzM3x8fGVufDB8fHx8fA%3D%3D',
              'https://images.unsplash.com/photo-1750564042970-27123995da1b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyfHx8ZW58MHx8fHx8'
              , 'https://images.unsplash.com/photo-1750564042970-27123995da1b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyfHx8ZW58MHx8fHx8', 'https://images.unsplash.com/photo-1750564042970-27123995da1b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyfHx8ZW58MHx8fHx8'
            ].map((item, key) => {
              return (
                <div key={key} className="max-h-[50vh] bg-green-900 object-cover object-center  ">

                  <img className="w-full h-full" src={item} alt="" />
                </div>


              )
            })
          }
        </div>
      </div>
    </div>

  );
};

export default Mixtext;
