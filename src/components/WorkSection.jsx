import { useEffect, useRef, useState } from "react";
import { EXPERIENCE, PROJECTS } from "../data/portfolio";
import { useMagnetic } from "../hooks/useMagnetic";
import { useMotionPreferences } from "../hooks/useMotionPreferences";
import { RevealSection } from "./RevealSection";
import { SectionLabel } from "./SectionLabel";

function ProjectRow({ project }) {
  const rowRef = useRef(null);
  const previewRef = useRef(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { reducedMotion, finePointer } = useMotionPreferences();

  useMagnetic(rowRef);

  useEffect(() => {
    const row = rowRef.current;
    const preview = previewRef.current;
    if (!row || !preview || !finePointer) return;

    let active = false;
    let targetX = -999;
    let targetY = -999;
    let currX = -999;
    let currY = -999;
    let lastX = 0;
    let tilt = -1.5;
    let rafId = 0;

    const positionPreview = (clientX, clientY) => {
      const pw = 320;
      const ph = 200;
      const pad = 20;
      let px = clientX - pw * 0.5;
      if (px < pad) px = pad;
      if (px + pw + pad > window.innerWidth) {
        px = window.innerWidth - pw - pad;
      }
      let py = clientY - ph - 20;
      if (py < pad) {
        py = clientY + 24;
      }
      if (py + ph + pad > window.innerHeight) {
        py = window.innerHeight - ph - pad;
      }
      const dx = clientX - lastX;
      lastX = clientX;
      tilt = Math.max(-4, Math.min(4, dx * 0.25));
      targetX = px;
      targetY = py;
    };

    const onEnter = (e) => {
      if (window.innerWidth < 768) return;
      active = true;
      lastX = e.clientX;
      positionPreview(e.clientX, e.clientY);
      currX = targetX;
      currY = targetY;
      preview.style.transform = `translate3d(${currX.toFixed(1)}px, ${currY.toFixed(1)}px, 0) scale(1) rotate(${
        reducedMotion ? 0 : tilt.toFixed(2)
      }deg)`;
      preview.classList.add("is-visible");
    };

    const onMove = (e) => {
      if (!active || window.innerWidth < 768) return;
      positionPreview(e.clientX, e.clientY);
      if (reducedMotion) {
        preview.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0) scale(1)`;
      }
    };

    const onLeave = () => {
      active = false;
      preview.classList.remove("is-visible");
    };

    row.addEventListener("mouseenter", onEnter);
    row.addEventListener("mousemove", onMove);
    row.addEventListener("mouseleave", onLeave);

    if (!reducedMotion) {
      const animate = () => {
        if (active) {
          currX += (targetX - currX) * 0.18;
          currY += (targetY - currY) * 0.18;
          tilt *= 0.9;
          preview.style.transform = `translate3d(${currX.toFixed(1)}px, ${currY.toFixed(1)}px, 0) scale(1) rotate(${tilt.toFixed(2)}deg)`;
        }
        rafId = requestAnimationFrame(animate);
      };
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      row.removeEventListener("mouseenter", onEnter);
      row.removeEventListener("mousemove", onMove);
      row.removeEventListener("mouseleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [finePointer, reducedMotion]);

  const handleRowClick = () => {
    if (window.innerWidth < 768) {
      setMobileOpen((prev) => !prev);
    }
  };

  return (
    <>
      <article
        ref={rowRef}
        onClick={handleRowClick}
        className="magnetic-item group border-b border-outline-variant py-gutter-lg transition-colors duration-state-change hover:bg-surface-container-low/60 cursor-pointer"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-lg items-start lg:items-center">
          <div className="lg:col-span-2 flex items-baseline gap-gutter-md">
            <span className="font-label text-label-sm text-primary tabular-nums">
              {project.number}
            </span>
            <h3 className="font-headline text-title-lg text-on-surface group-hover:text-primary transition-colors duration-state-change">
              {project.name}
            </h3>
          </div>

          <div className="lg:col-span-3">
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {project.description}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap gap-gutter-xs">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded border border-outline-variant bg-surface-container font-label text-label-sm text-on-surface-variant"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="font-label text-label-sm text-on-surface hover:text-primary transition-colors duration-state-change whitespace-nowrap"
              >
                Live Demo
              </a>
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="font-label text-label-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change whitespace-nowrap"
              >
                Source Code
              </a>
            </div>
            <div className="flex items-center gap-gutter-sm shrink-0">
              <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                {project.year}
              </span>
              <span
                className="material-symbols-outlined text-[18px] text-on-surface-variant group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-state-change"
                aria-hidden="true"
              >
                arrow_outward
              </span>
            </div>
          </div>
        </div>

        {/* Mobile Tap-to-Expand Preview */}
        <div
          id="velox-mobile-preview"
          className={`${mobileOpen ? "" : "hidden "}md:hidden mt-gutter-md pt-gutter-md border-t border-outline-variant`}
        >
          <div className="rounded-lg overflow-hidden border border-outline-variant bg-surface-container">
            <img
              src={project.previewImage}
              alt={project.previewAlt}
              className="w-full h-48 object-cover block"
            />
          </div>
        </div>
      </article>

      {/* Desktop Floating Project Preview */}
      <div
        ref={previewRef}
        id="velox-floating-preview"
        aria-hidden="true"
        className="hidden md:block rounded-lg overflow-hidden border border-outline bg-surface-container shadow-2xl"
      >
        <img
          src={project.previewImage}
          alt={project.previewAlt}
          className="w-full h-full object-cover block"
        />
      </div>
    </>
  );
}

export function WorkSection() {
  const [activeTab, setActiveTab] = useState("projects");

  return (
    <RevealSection id="work">
      {(revealed) => (
        <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <SectionLabel
              text="02 · SELECTED WORK"
              triggerScramble={revealed}
            />
            <div
              className="flex items-center gap-gutter-md border-b border-outline-variant self-start sm:self-auto"
              role="tablist"
              aria-label="Projects and Experience"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "projects"}
                onClick={() => setActiveTab("projects")}
                className={`font-label text-label-md border-b-2 pb-1.5 -mb-px transition-colors duration-state-change focus-visible:outline-none focus-visible:text-primary ${
                  activeTab === "projects"
                    ? "text-on-surface border-primary"
                    : "text-on-surface-variant hover:text-on-surface border-transparent"
                }`}
              >
                Projects
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "experience"}
                onClick={() => setActiveTab("experience")}
                className={`font-label text-label-md border-b-2 pb-1.5 -mb-px transition-colors duration-state-change focus-visible:outline-none focus-visible:text-primary ${
                  activeTab === "experience"
                    ? "text-on-surface border-primary"
                    : "text-on-surface-variant hover:text-on-surface border-transparent"
                }`}
              >
                Experience
              </button>
            </div>
          </div>

          {activeTab === "projects" ? (
            <div className="border-t border-outline-variant">
              {PROJECTS.map((project) => (
                <ProjectRow key={project.number} project={project} />
              ))}

              <div className="border-b border-outline-variant py-gutter-lg flex items-center justify-between gap-gutter-md text-on-surface-variant">
                <div className="flex items-baseline gap-gutter-md">
                  <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                    02
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant">
                    More projects coming soon
                  </span>
                </div>
                <span className="font-label text-label-sm text-on-surface-variant uppercase whitespace-nowrap shrink-0">
                  IN PROGRESS
                </span>
              </div>
            </div>
          ) : (
            <div className="border-t border-outline-variant">
              {EXPERIENCE.map((item) => (
                <div
                  key={item.number}
                  className="border-b border-outline-variant py-gutter-lg"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-lg items-start">
                    <div className="lg:col-span-4 flex items-baseline gap-gutter-md">
                      <span className="font-label text-label-sm text-primary tabular-nums">
                        {item.number}
                      </span>
                      <div className="flex flex-col gap-gutter-xs">
                        <h3 className="font-title text-title-lg text-on-surface">
                          {item.title}
                        </h3>
                        {item.subtitle && (
                          <span className="font-label text-label-sm text-on-surface-variant">
                            {item.subtitle}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="lg:col-span-6">
                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        {item.description}
                      </p>
                    </div>
                    <div className="lg:col-span-2 flex items-center lg:justify-end">
                      <span className="font-label text-label-sm text-primary tabular-nums whitespace-nowrap">
                        {item.year}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </RevealSection>
  );
}
