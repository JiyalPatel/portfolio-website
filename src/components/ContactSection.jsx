import { useEffect, useRef, useState } from "react";
import { CONTACT_DATA } from "../data/portfolio";
import { ActionButton } from "./ActionButton";
import { RevealSection } from "./RevealSection";
import { SectionLabel } from "./SectionLabel";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(CONTACT_DATA.email).catch(() => {});
    }
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setCopied(false);
    }, 1800);
  };

  return (
    <RevealSection id="contact">
      {(revealed) => (
        <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl py-section-lg md:py-section-xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
            <div className="md:col-span-4">
              <SectionLabel
                text={CONTACT_DATA.sectionLabel}
                triggerScramble={revealed}
              />
            </div>

            <div className="md:col-span-8 flex flex-col gap-gutter-lg">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                {CONTACT_DATA.heading}
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                {CONTACT_DATA.description}
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <ActionButton
                  href={`mailto:${CONTACT_DATA.email}`}
                  variant="primary"
                >
                  <span>{CONTACT_DATA.email}</span>
                  <span
                    className="material-symbols-outlined text-[18px]"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                </ActionButton>

                <ActionButton
                  as="button"
                  type="button"
                  variant="secondary"
                  onClick={handleCopyEmail}
                  className={copied ? "border-primary text-primary" : ""}
                >
                  <span>{copied ? "Copied!" : "Copy email"}</span>
                </ActionButton>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-xl pt-gutter-lg border-t border-outline-variant">
                {CONTACT_DATA.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-xs font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change"
                  >
                    <span>{social.label}</span>
                    <span
                      className="material-symbols-outlined text-[15px]"
                      aria-hidden="true"
                    >
                      arrow_outward
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </RevealSection>
  );
}
