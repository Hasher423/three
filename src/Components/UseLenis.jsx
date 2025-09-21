import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";


function useLenis({
  lerp = 0.02, // inertia factor (0 = instant, 1 = no movement, best around 0.05–0.1)
  smooth = true,
} = {}) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp,   
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [lerp, smooth]);
}

export default useLenis;
