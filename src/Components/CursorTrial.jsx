import gsap from "gsap";
import React, { useEffect } from "react";

const CursorTrial = () => {
    const images = [
        "https://images.unsplash.com/photo-1750564042970-27123995da1b?w=500&auto=format&fit=crop&q=60",
        "https://images.unsplash.com/photo-1757898023680-df17835d6b18?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0MHx8fGVufDB8fHx8fA%3D%3D",
        "https://images.unsplash.com/photo-1758117169072-f88e681888d9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzOXx8fGVufDB8fHx8fA%3D%3D",
        "https://plus.unsplash.com/premium_photo-1664439520356-6b3c7d54ae42?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzM3x8fGVufDB8fHx8fA%3D%3D",
        "https://images.unsplash.com/photo-1758220829551-6d02d06798c7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0N3x8fGVufDB8fHx8fA%3D%3D",
        'https://images.unsplash.com/photo-1706058114346-feb3e0f04bbc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDJ8Ym84alFLVGFFMFl8fGVufDB8fHx8fA%3D%3D',
        'https://images.unsplash.com/photo-1758007664211-49b4805638e5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDEwfGJvOGpRS1RhRTBZfHxlbnwwfHx8fHw%3D',
        'https://plus.unsplash.com/premium_photo-1671650125931-7f85b7db0551?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDEzfGJvOGpRS1RhRTBZfHxlbnwwfHx8fHw%3D',

    ];

    useEffect(() => {
        const container = document.querySelector(".container");
        let currentIndex = 0;
        let lastX = 0;
        let lastY = 0;
        const distanceThreshold = 80;

        const handleMove = (e) => {
            const dx = e.clientX - lastX;
            const dy = e.clientY - lastY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance > distanceThreshold) {
                createTrail(e.clientX, e.clientY);
                lastX = e.clientX;
                lastY = e.clientY;
            }
        };

        function createTrail(x, y) {
            const img = document.createElement("img");
            img.className =
                "absolute w-[15vmax] aspect-[9/12] rounded-xl object-cover pointer-events-none";
            img.src = images[currentIndex];
            container.appendChild(img);

            currentIndex = (currentIndex + 1) % images.length;

            // ✅ center the image on cursor
            gsap.set(img, {
                x,
                y,
                xPercent: -50,
                yPercent: -50,
                scale: 0,
                opacity: 0,
            });

            gsap.to(img, {
                scale: 1,
                opacity: 1,
                duration: 0.4,
                ease: "power2.out",
            });

            gsap.to(img, {
                scale: 0.6,
                opacity: 0,
                duration: 1,
                delay: 0.4,
                ease: "power2.in",
                onComplete: () => img.remove(),
            });
        }

        window.addEventListener("mousemove", handleMove);
        return () => window.removeEventListener("mousemove", handleMove);
    }, []);

    return (
        <div className="relative w-full h-screen inset-0 bg-zinc-900 overflow-hidden">
            <div className="container h-full w-full relative  ">
                <p className="absolute top-0 left-0 text-white font-Kajiro mt-6 text-[20rem] leading-[20vw] text-center  ">IT IS THE FUTUTRE OF WEB DEVELOPMENT !</p>
            </div>
        </div>
    );
};

export default CursorTrial;
