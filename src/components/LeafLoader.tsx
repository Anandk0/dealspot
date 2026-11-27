"use client";
import { useLang } from "@/lib/lang-context";

const LEAF_PATH = "M0-3C8-7 9.5-16 0-23C-9.5-16-8-7 0-3Z";

interface LeafLoaderProps {
  /** Width/height in px. Omit for the default 40px. Matches the lucide `size` prop. */
  size?: number;
  className?: string;
  /** Accessible name. Defaults to a bilingual "Loading". */
  label?: string;
  /** "white" for green or dark backgrounds. */
  tone?: "brand" | "white";
}

/** Deal Spot three-leaf loader (styles in ds-loading.css). Replaces the circle spinner. */
export default function LeafLoader({ size, className = "", label, tone = "brand" }: LeafLoaderProps) {
  const { t } = useLang();
  const cls = ["ds-loader", tone === "white" ? "ds-loader--white" : "", size === undefined ? "" : "shrink-0", className]
    .filter(Boolean)
    .join(" ");
  return (
    <span
      className={cls}
      style={size === undefined ? undefined : { width: size, height: size }}
      role="status"
      aria-label={label ?? t("ಲೋಡ್ ಆಗುತ್ತಿದೆ", "Loading")}
    >
      <svg viewBox="-24 -24 48 48" aria-hidden="true">
        <g className="ds-loader__spin">
          <g><path className="ds-loader__leaf" d={LEAF_PATH} /></g>
          <g transform="rotate(120)"><path className="ds-loader__leaf" d={LEAF_PATH} /></g>
          <g transform="rotate(240)"><path className="ds-loader__leaf" d={LEAF_PATH} /></g>
        </g>
      </svg>
    </span>
  );
}

/** Small hopping leaves for buttons and inline text. Takes the text colour. */
export function LeafDots({ className = "" }: { className?: string }) {
  return (
    <svg className={`ds-leaves ${className}`.trim()} viewBox="0 0 44 16" aria-hidden="true">
      <path d="M7 15C12 12 12 5 7 1C2 5 2 12 7 15Z" />
      <path d="M22 15C27 12 27 5 22 1C17 5 17 12 22 15Z" />
      <path d="M37 15C42 12 42 5 37 1C32 5 32 12 37 15Z" />
    </svg>
  );
}

interface LoadingBlockProps {
  text?: string;
  /** inline: in the flow. cover: over a relative parent. page: over the whole page. */
  variant?: "inline" | "cover" | "page";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function LoadingBlock({ text, variant = "inline", size = "md", className = "" }: LoadingBlockProps) {
  const px = size === "sm" ? 24 : size === "lg" ? 64 : 40;
  const cls = ["ds-loading", variant === "inline" ? "" : `ds-loading--${variant}`, className].filter(Boolean).join(" ");
  return (
    <div className={cls}>
      <LeafLoader size={px} />
      {text && <span>{text}</span>}
    </div>
  );
}
