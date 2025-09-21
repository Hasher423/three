import gsap from "gsap";
import React, { useRef, useEffect } from "react";

const Fluid = () => {
    const innerRef = useRef(null);
    const innerRef2 = useRef(null);

    useEffect(() => {
        if (innerRef.current) {
            gsap.to(innerRef.current, {
                // y: 100,
                x: 300,
                repeat: -1,
                yoyo: true,
                duration: 3,
                ease: "power1.inOut",
            });
            gsap.to(innerRef2.current, {
                // y: 100,
                x: -300,
                repeat: -1,
                yoyo: true,
                duration: 3,
                ease: "power1.inOut",
            });
        }
    }, []);

    return (
        <div className="w-full relative h-screen overflow-hidden">
            <div className="absolute w-full h-1/4 top-0 overflow-hidden">
                <div className="w-1/2 absolute bottom-[-90px] h-60 2xl:h-80 rounded-full blur-xl bg-orange-700">
                    <div
                        ref={innerRef}
                        className="w-1/2 absolute bottom-[-20px]  left-0 h-60  rounded-full blur-xl bg-purple-700"
                    ></div>
                </div>
                <div className="w-1/2 absolute bottom-[-90px] right-0 h-60 2xl:h-80 rounded-full blur-xl bg-orange-700">
                    <div
                        ref={innerRef2}
                        className="w-1/2 absolute bottom-[-20px]  right-0 h-60 rounded-full blur-xl bg-purple-700"
                    ></div>
                </div>
            </div>

            <div className="absolute top-1/2 md:top-0 left-0 font-extrabold text-5xl md:text-[clamp(3rem,calc(10vw+0.9rem),10rem)] 2xl:text-[19rem] 2xl:leading-[20rem] md:leading-[clamp(3rem,calc(10vw+0.9rem),10rem)] text-center">
                <span className="md:text-white ">LET'S CREATE </span>SOMETHING GREAT TOGETHER !
            </div>
        </div>
    );
};

export default Fluid;
