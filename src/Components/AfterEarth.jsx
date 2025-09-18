import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrambleTextPlugin,ScrollTrigger);

const AfterEarth = () => {
  const textRef = useRef(null);

  useEffect(() => {
    gsap.to(textRef.current, {
      scrollTrigger:{
        trigger:textRef.current,
        start:'top bottom'
      },
      duration: 3,
      scrambleText: {
        text: "CREATIVE IMMERSIVE DYNAMIC EXPERINCES THAT MOVE WITH YOU ! and interactivity using THREE.JS that is more than you imagination ! ",
        chars: "lowercase", // "upperCase", "lowerCase", "symbols", or custom string
        speed: 0.7
      }
    });
  }, []);

  return (
    <div
      className="h-screen sticky top-0 uppercase overflow-hidden w-full text-white bg-black font-BebasNeue text-[clamp(2rem,calc(4vw+0.9rem),7rem)]
      leading-[clamp(2rem,calc(4vw+0.9rem),7rem)] 
      "
      ref={textRef}
    >
    </div>
  );
};

export default AfterEarth;
