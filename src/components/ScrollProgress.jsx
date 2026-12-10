import { useEffect, useRef } from "react";
import { useMotionPreferences } from "../hooks/useMotionPreferences";

export function ScrollProgress() {
  const barRef = useRef(null);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    const bar = barRef.current;
    if (!bar || reducedMotion) return;

    const update = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [reducedMotion]);

  return <div ref={barRef} id="scroll-progress" aria-hidden="true" />;
}
