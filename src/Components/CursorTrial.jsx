import gsap from "gsap";
import React, { useEffect, useState } from "react";

const CursorTrial = () => {
  const images = [
    "https://images.unsplash.com/photo-1750564042970-27123995da1b?w=500&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1757898023680-df17835d6b18?w=500&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1758117169072-f88e681888d9?w=500&auto=format&fit=crop&q=60",
    "https://plus.unsplash.com/premium_photo-1664439520356-6b3c7d54ae42?w=500&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1758220829551-6d02d06798c7?w=500&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1706058114346-feb3e0f04bbc?w=500&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1758007664211-49b4805638e5?w=500&auto=format&fit=crop&q=60",
    "https://plus.unsplash.com/premium_photo-1671650125931-7f85b7db0551?w=500&auto=format&fit=crop&q=60",
  ];

  const [ready, setReady] = useState(false);

  useEffect(() => {
    let loadedCount = 0;

    // preload images
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === images.length) {
          // wait for fonts too
          document.fonts.ready.then(() => setReady(true));
        }
      };
    });
  }, []);

  useEffect(() => {
    if (!ready) return;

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
  }, [ready]);

  return (
    <div className="relative pointer-events-none w-full h-screen bg-zinc-900 overflow-hidden">
      <div className="container h-full w-full relative text-center mx-auto">
        {!ready ? (
          <p className="text-white text-3xl absolute inset-0 flex items-center justify-center">
            Loading assets...
          </p>
        ) : (
          <>
            <p className="absolute top-0 left-0 text-white font-Cinzel mt-6 text-[clamp(7rem,calc(25vw+0.9rem),20rem)] leading-[clamp(3rem,calc(14vmax+3rem),20rem)]">
              IT IS THE FUTURE OF WEB DEVELOPMENT !
            </p>
            <p className="absolute bottom-0 text-[2vmax] text-white text-center w-full font-cinzel">
              Move your mouse here !
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default CursorTrial;
