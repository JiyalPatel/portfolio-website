import { useEffect, useRef, useState } from "react";
import { useMotionPreferences } from "../hooks/useMotionPreferences";

export function RevealSection({ id, className = "", children }) {
  const sectionRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      return;
    }

    let userHasScrolled = false;
    const onScroll = () => {
      userHasScrolled = true;
    };
    window.addEventListener("scroll", onScroll, { once: true, passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (
              userHasScrolled &&
              !reducedMotion &&
              typeof el.animate === "function"
            ) {
              el.animate(
                [
                  { opacity: 0.25, transform: "translateY(16px)" },
                  { opacity: 1, transform: "translateY(0)" },
                ],
                {
                  duration: 480,
                  easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                }
              );
            }
            if (userHasScrolled) {
              setRevealed(true);
            }
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`border-t border-outline-variant reveal-section ${className}`}
    >
      {typeof children === "function" ? children(revealed) : children}
    </section>
  );
}
