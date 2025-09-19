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
        text: "CREATIVE IMMERSIVE DYNAMIC EXPERINCES THAT MOVE WITH YOU ! and interactivity using THREE.JS that is more than you imagination ! ",
        chars: "lowercase", // "upperCase", "lowerCase", "symbols", or custom string
        speed: 0.7
      }
    });
  }, []);

  return (
    <div className="relative">
      <div
        className="relative h-screen  uppercase overflow-hidden w-full text-white bg-black font-BebasNeue text-[clamp(2rem,calc(4vw+0.9rem),7rem)]
      leading-[clamp(2rem,calc(4vw+0.9rem),7rem)] 
      "
        ref={textRef}
      >
      </div>
      {/* <div className="text-5xl text-white fill-transparent font-bold bg-transparent absolute top-0  z-50 ">
        Lorem, ipsum dolor. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatum debitis nesciunt iusto tenetur! Enim beatae ipsam fugit sit dignissimos eos!
      </div> */}
    </div>
  );
};

export default AfterEarth;
