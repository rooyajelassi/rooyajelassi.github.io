import { Languages } from "lucide-react";
import { useLanguage } from "../lib/LanguageContext";
import { useT } from "../i18n/ui";

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { toggleLang } = useLanguage();
  const t = useT();

  return (
    <button
      onClick={toggleLang}
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 font-mono text-[0.72rem] tracking-wide transition-colors hover:bg-[var(--color-accent-wash)] ${className}`}
      style={{ color: "var(--color-text-soft)" }}
      aria-label={`Switch language to ${t.langToggleLabel}`}
    >
      <Languages size={14} strokeWidth={2} />
      {t.langToggleLabel}
    </button>
  );
}
