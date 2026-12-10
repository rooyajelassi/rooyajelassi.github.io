import type { Impact } from "../data/content";
import { useT } from "../i18n/ui";

export function ImpactBadge({ impact }: { impact: Impact }) {
  const t = useT();

  const STYLES: Record<Impact, { label: string; className: string; style?: React.CSSProperties }> = {
    critical: {
      label: t.impact.critical,
      className: "text-[var(--color-bg)]",
      style: { backgroundColor: "var(--color-accent)" },
    },
    high: {
      label: t.impact.high,
      className: "border",
      style: { borderColor: "var(--color-accent)", color: "var(--color-accent)" },
    },
    medium: {
      label: t.impact.medium,
      className: "border",
      style: { borderColor: "var(--color-border)", color: "var(--color-text-soft)" },
    },
  };

  const s = STYLES[impact];
  return (
    <span
      className={`inline-flex items-center rounded-sm px-2 py-0.5 font-mono text-[0.65rem] font-semibold tracking-[0.1em] uppercase ${s.className}`}
      style={s.style}
    >
      {s.label}
    </span>
  );
}
