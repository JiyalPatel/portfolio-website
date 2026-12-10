import { useEffect, useState } from "react";
import { HERO_DATA, RESUME } from "../data/portfolio";
import { useMotionPreferences } from "../hooks/useMotionPreferences";
import { ActionButton } from "./ActionButton";
import { AsciiPortrait } from "./AsciiPortrait";

const SCRAMBLE_CHARS = ".:-=+*#%@/<>{}";

export function HeroSection() {
  const { reducedMotion } = useMotionPreferences();
  const [headingText, setHeadingText] = useState(HERO_DATA.heading);

  useEffect(() => {
    if (reducedMotion) return;

    const finalText = HERO_DATA.heading;
    const duration = 180;
    let startTime = null;
    let rafId = 0;

    const decodeFrame = (now) => {
      if (startTime === null) startTime = now;
      const progress = Math.min(1, (now - startTime) / duration);
      const revealedCount = Math.floor(progress * finalText.length);
      let out = "";

      for (let i = 0; i < finalText.length; i++) {
        const ch = finalText[i];
        if (ch === " " || i < revealedCount) {
          out += ch;
        } else {
          out +=
            SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
      }

      setHeadingText(out);
      if (progress < 1) {
        rafId = requestAnimationFrame(decodeFrame);
      } else {
        setHeadingText(finalText);
      }
    };

    rafId = requestAnimationFrame(decodeFrame);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  return (
    <section className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl pt-gutter-xl pb-section-lg md:pt-section-sm md:pb-section-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-lg items-center">
        {/* Left Column: Editorial Typography & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg order-2 lg:order-1">
          <div className="inline-flex items-center gap-gutter-sm">
            <span
              className="w-1.5 h-1.5 rounded-full bg-primary inline-block"
              aria-hidden="true"
            />
            <span className="font-label text-label-md text-on-surface-variant uppercase">
              {HERO_DATA.eyebrow}
            </span>
          </div>

          <h1
            id="hero-decode-heading"
            className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance"
          >
            {reducedMotion ? HERO_DATA.heading : headingText}
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            {HERO_DATA.description}
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <ActionButton href="#work" variant="primary">
              <span>Explore my work</span>
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >
                arrow_downward
              </span>
            </ActionButton>

            <ActionButton
              href={RESUME.href}
              download={RESUME.downloadName}
              variant="secondary"
            >
              <span>{RESUME.label}</span>
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >
                download
              </span>
            </ActionButton>

            <ActionButton href="#contact" variant="secondary">
              <span>Get in touch</span>
            </ActionButton>
          </div>
        </div>

        {/* Right Column: Interactive ASCII Portrait */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-end order-1 lg:order-2">
          <div className="w-full max-w-[440px] flex flex-col items-center gap-gutter-sm">
            <div className="relative w-full aspect-[4/4.2] flex items-center justify-center overflow-hidden select-none">
              <AsciiPortrait />
            </div>
            <div className="flex items-center justify-start w-full px-gutter-sm">
              <span className="font-label text-label-sm text-on-surface-variant uppercase whitespace-nowrap">
                {HERO_DATA.portraitLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
