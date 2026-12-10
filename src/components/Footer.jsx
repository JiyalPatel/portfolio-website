import { FOOTER_DATA } from "../data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-outline-variant">
      <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl py-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm">
        <span className="font-label text-label-sm text-on-surface-variant">
          {FOOTER_DATA.copyright}
        </span>
        <span className="font-label text-label-sm text-on-surface-variant">
          {FOOTER_DATA.location}
        </span>
      </div>
    </footer>
  );
}
