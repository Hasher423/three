import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrambleTextPlugin, ScrollTrigger);

const AfterEarth = () => {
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
    text-white bg-black font-cinzel 
    text-[clamp(2rem,calc(4vw+0.9rem),7rem)] 
    leading-[clamp(2rem,calc(4vw+0.9rem),7rem)]"
        ref={textRef}
      >
      </div>

      <div className="h-[200vh] w-full bg-black">
        <h1 className="absolute text-white top-1/2 z-50  font-extrabold text-[clamp(2rem,calc(4vw+0.9rem),7rem)] bg-black  mix-blend-difference uppercase pointer-events-none" > VISIBLE FRONT TEXT </h1>
        <div className="w-full absolute top-1/2 flex  h-screen bg-transparent">
          <div className="w-1/3 h-1/3 bg-green-900 m-20">

          </div>
          <div className="w-1/3 h-1/3 bg-green-900 m-20">

          </div>
          <div className="w-1/3 h-1/3 bg-green-900 m-20">

          </div>
        </div>
      </div>
    </div>

  );
};

export default AfterEarth;
