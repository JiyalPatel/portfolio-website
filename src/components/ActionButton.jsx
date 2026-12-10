import { useRef } from "react";
import { useMagnetic } from "../hooks/useMagnetic";

const VARIANT_CLASSES = {
  primary:
    "bg-primary text-on-primary hover:bg-on-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
  secondary:
    "bg-transparent text-on-surface border border-outline hover:border-primary hover:text-primary",
};

export function ActionButton({
  as = "a",
  variant = "primary",
  size = "default",
  className = "",
  children,
  ...props
}) {
  const ref = useRef(null);
  useMagnetic(ref);

  const sizeClasses =
    size === "compact"
      ? "gap-gutter-xs px-3 py-1.5 font-label text-label-md whitespace-nowrap shrink-0"
      : "gap-gutter-sm px-gutter-lg py-3 font-label text-label-lg";

  const baseClasses =
    "magnetic-item inline-flex items-center justify-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

  const combined = `${baseClasses} ${sizeClasses} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${className}`;

  if (as === "button") {
    return (
      <button ref={ref} className={combined} {...props}>
        {children}
      </button>
    );
  }

  return (
    <a ref={ref} className={combined} {...props}>
      {children}
    </a>
  );
}
