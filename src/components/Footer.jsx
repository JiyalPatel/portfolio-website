import { FOOTER_DATA } from "../data/portfolio";
import { useMotionPreferences } from "../hooks/useMotionPreferences";
import { ActionButton } from "./ActionButton";

export function Footer() {
  const { reducedMotion } = useMotionPreferences();

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="border-t border-outline-variant">
      <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl py-gutter-lg flex items-center justify-between gap-gutter-sm">
        <span className="font-label text-label-sm text-on-surface-variant">
          {FOOTER_DATA.copyright}
        </span>
        <ActionButton
          as="button"
          type="button"
          variant="secondary"
          onClick={handleScrollTop}
          aria-label="Back to top"
          className="!p-2"
        >
          <span
            className="material-symbols-outlined text-[18px]"
            aria-hidden="true"
          >
            arrow_upward
          </span>
        </ActionButton>
      </div>
    </footer>
  );
}
