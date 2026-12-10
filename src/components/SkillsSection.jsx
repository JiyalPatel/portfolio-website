import { ALSO_FAMILIAR_WITH, SKILL_GROUPS } from "../data/portfolio";
import { RevealSection } from "./RevealSection";
import { SectionLabel } from "./SectionLabel";
import { SkillList } from "./SkillList";

export function SkillsSection() {
  return (
    <RevealSection id="skills">
      {(revealed) => (
        <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl py-section-lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg">
            <div className="md:col-span-4">
              <SectionLabel
                text="03 · SKILLS & TOOLS"
                triggerScramble={revealed}
              />
            </div>

            <div className="md:col-span-8 flex flex-col gap-gutter-lg">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xl">
                {SKILL_GROUPS.map((group) => (
                  <SkillList
                    key={group.title}
                    title={group.title}
                    items={group.items}
                  />
                ))}
              </div>

              <p className="font-label text-label-sm text-on-surface-variant pt-gutter-sm border-t border-outline-variant">
                {ALSO_FAMILIAR_WITH}
              </p>
            </div>
          </div>
        </div>
      )}
    </RevealSection>
  );
}
