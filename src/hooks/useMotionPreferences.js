import { useEffect, useState } from "react";

export function useMotionPreferences() {
  const [prefs, setPrefs] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) {
      return { reducedMotion: false, finePointer: false };
    }
    return {
      reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      finePointer: window.matchMedia("(pointer: fine)").matches,
    };
  });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerMq = window.matchMedia("(pointer: fine)");

    const update = () => {
      setPrefs({
        reducedMotion: motionMq.matches,
        finePointer: pointerMq.matches,
      });
    };

    motionMq.addEventListener("change", update);
    pointerMq.addEventListener("change", update);
    return () => {
      motionMq.removeEventListener("change", update);
      pointerMq.removeEventListener("change", update);
    };
  }, []);

  return prefs;
}
