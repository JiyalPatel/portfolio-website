import { EDUCATION_ITEMS } from "../data/portfolio";
import { RevealSection } from "./RevealSection";
import { SectionLabel } from "./SectionLabel";

export function EducationSection() {
  return (
    <RevealSection id="education">
      {(revealed) => (
        <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl py-section-lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg">
            <div className="md:col-span-4">
              <SectionLabel
                text="04 · EDUCATION"
                triggerScramble={revealed}
              />
            </div>

            <div className="md:col-span-8 flex flex-col gap-gutter-lg">
              {EDUCATION_ITEMS.map((item, idx) => {
                const isLast = idx === EDUCATION_ITEMS.length - 1;
                return (
                  <div
                    key={item.degree}
                    className={`flex flex-col gap-gutter-sm${
                      isLast ? "" : " pb-gutter-lg border-b border-outline-variant"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-gutter-xs">
                      <h3 className="font-title text-title-lg text-on-surface">
                        {item.degree}
                      </h3>
                      <span
                        className={`font-label text-label-md tabular-nums ${
                          item.statusHighlight
                            ? "text-primary"
                            : "text-on-surface-variant"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    {item.institution && (
                      <p className="font-label text-label-md text-on-surface-variant">
                        {item.institution}
                      </p>
                    )}
                    <p
                      className={`font-body text-body-md text-on-surface-variant text-pretty max-w-prose${
                        item.institution ? " pt-gutter-xs" : ""
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </RevealSection>
  );
}
