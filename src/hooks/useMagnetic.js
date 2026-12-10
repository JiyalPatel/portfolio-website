import { useEffect } from "react";
import { useMotionPreferences } from "./useMotionPreferences";

export function useMagnetic(ref) {
  const { reducedMotion, finePointer } = useMotionPreferences();

  useEffect(() => {
    const el = ref.current;
    if (!el || !finePointer || reducedMotion) return;

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      const maxShift = 6;
      const tx = Math.max(-maxShift, Math.min(maxShift, relX * maxShift * 2));
      const ty = Math.max(-maxShift, Math.min(maxShift, relY * maxShift * 2));
      el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
    };

    const handleLeave = () => {
      el.style.transform = "translate3d(0, 0, 0)";
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
      el.style.transform = "";
    };
  }, [ref, finePointer, reducedMotion]);
}
