import { NAV_ITEMS, RESUME } from "../data/portfolio";
import { ActionButton } from "./ActionButton";

export function Header({ activeSection }) {
  return (
    <header className="w-full border-b border-outline-variant bg-surface sticky top-0 z-30">
      <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl h-16 flex items-center justify-between gap-gutter-sm md:gap-gutter-md">
        <a
          href="#top"
          className="inline-flex items-center gap-gutter-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded shrink-0"
        >
          <span
            className="w-2 h-2 rounded-full bg-primary inline-block"
            aria-hidden="true"
          />
          <span className="font-label text-label-lg text-on-surface group-hover:text-primary transition-colors duration-state-change whitespace-nowrap">
            Jiyal Patel
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-gutter-md md:gap-gutter-lg"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.target;
            return (
              <a
                key={item.target}
                href={`#${item.target}`}
                className={`nav-link font-label text-label-md text-on-surface-variant hover:text-on-surface transition-colors duration-state-change whitespace-nowrap ${item.visibilityClass} ${
                  isActive ? "is-active" : ""
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <ActionButton
            href={RESUME.href}
            download={RESUME.downloadName}
            variant="secondary"
            size="compact"
          >
            <span>{RESUME.label}</span>
            <span
              className="material-symbols-outlined text-[15px]"
              aria-hidden="true"
            >
              download
            </span>
          </ActionButton>
        </nav>
      </div>
    </header>
  );
}
