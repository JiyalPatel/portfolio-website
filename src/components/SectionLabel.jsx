import { useEffect, useRef, useState } from "react";
import { useMotionPreferences } from "../hooks/useMotionPreferences";

const LABEL_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.:-+*";

export function SectionLabel({ text, triggerScramble }) {
  const { reducedMotion } = useMotionPreferences();
  const [displayText, setDisplayText] = useState(text);
  const hasScrambledRef = useRef(false);

  useEffect(() => {
    if (!triggerScramble || hasScrambledRef.current) return;
    hasScrambledRef.current = true;

    if (reducedMotion) {
      setDisplayText(text);
      return;
    }

    const duration = 220;
    let start = null;
    let rafId = 0;

    const tick = (now) => {
      if (start === null) start = now;
      const progress = Math.min(1, (now - start) / duration);
      const revealIdx = Math.floor(progress * text.length);
      let next = "";

      for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (c === " " || c === "·" || i < revealIdx) {
          next += c;
        } else {
          next += LABEL_CHARS[Math.floor(Math.random() * LABEL_CHARS.length)];
        }
      }

      setDisplayText(next);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayText(text);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [triggerScramble, text, reducedMotion]);

  return (
    <span className="font-label text-label-md text-on-surface-variant uppercase">
      {displayText}
    </span>
  );
}
