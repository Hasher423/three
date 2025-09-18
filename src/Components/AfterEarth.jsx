import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(ScrambleTextPlugin);

const AfterEarth = () => {
  const textRef = useRef(null);

  useEffect(() => {
    gsap.to(textRef.current, {
      duration: 2,
      scrambleText: {
        text: "After Earth 🚀",
        chars: "afterearth)(*&^%$", // "upperCase", "lowerCase", "symbols", or custom string
        speed: 0.001
      }
    });
  }, []);

  return (
    <div
    className="h-screen"
      ref={textRef}
      style={{
        fontSize: "2rem",
        fontWeight: "bold",
        color: "limegreen",
        textAlign: "center",
        marginTop: "50px"
      }}
    >
      Loading...
    </div>
  );
};

export default AfterEarth;
