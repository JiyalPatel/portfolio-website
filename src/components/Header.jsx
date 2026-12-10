import { useEffect, useState } from "react";
import { NAV_ITEMS, RESUME } from "../data/portfolio";
import { ActionButton } from "./ActionButton";

export function Header({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="w-full border-b border-outline-variant bg-surface sticky top-0 z-30">
      <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl h-16 flex items-center justify-between gap-gutter-sm md:gap-gutter-md">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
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

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-gutter-lg"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.target;
            return (
              <a
                key={item.target}
                href={`#${item.target}`}
                className={`nav-link font-label text-label-md text-on-surface-variant hover:text-on-surface transition-colors duration-state-change whitespace-nowrap ${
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

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-gutter-sm">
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

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center p-2 rounded border border-outline text-on-surface hover:border-primary hover:text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span
              className="material-symbols-outlined text-[18px]"
              aria-hidden="true"
            >
              {menuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-outline-variant bg-surface px-page-margin py-gutter-md flex flex-col gap-gutter-xs"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.target;
            return (
              <a
                key={item.target}
                href={`#${item.target}`}
                onClick={() => setMenuOpen(false)}
                className={`py-2 font-label text-label-md transition-colors duration-state-change ${
                  isActive
                    ? "text-primary"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
