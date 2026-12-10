import { ABOUT_DATA } from "../data/portfolio";
import { RevealSection } from "./RevealSection";
import { SectionLabel } from "./SectionLabel";

export function AboutSection() {
  return (
    <RevealSection id="about">
      {(revealed) => (
        <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl py-section-lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg">
            <div className="md:col-span-4">
              <SectionLabel
                text={ABOUT_DATA.sectionLabel}
                triggerScramble={revealed}
              />
            </div>
            <div className="md:col-span-8 flex flex-col gap-gutter-lg">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                {ABOUT_DATA.heading}
              </h2>
              <div className="flex flex-col gap-gutter-md text-on-surface-variant max-w-prose">
                <p className="font-body text-body-lg text-on-surface text-pretty">
                  {ABOUT_DATA.lead}
                </p>
                {ABOUT_DATA.paragraphs.map((text, idx) => (
                  <p key={idx} className="font-body text-body-md text-pretty">
                    {text}
                  </p>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-md border-t border-outline-variant max-w-prose">
                <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                  {ABOUT_DATA.quote}
                </span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  {ABOUT_DATA.quoteAttribution}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </RevealSection>
  );
}
