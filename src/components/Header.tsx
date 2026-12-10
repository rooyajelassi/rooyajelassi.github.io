import { useActiveSection } from "../lib/useActiveSection";
import { useT } from "../i18n/ui";
import { Container } from "./Container";
import { LanguageToggle } from "./LanguageToggle";
import { Seal } from "./Seal";

export function Header() {
  const t = useT();
  const TABS = [
    { id: "summary", label: t.sidebar.nav.summary },
    { id: "history", label: t.sidebar.nav.history },
    { id: "exhibits", label: t.sidebar.nav.exhibits },
    { id: "attachments", label: t.sidebar.nav.attachments },
    { id: "contact", label: t.sidebar.nav.contact },
  ];
  const active = useActiveSection(TABS.map((tab) => tab.id));

  return (
    <header
      className="sticky top-0 z-40 border-b lg:hidden"
      style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-bg)" }}
    >
      <Container className="flex items-center gap-3 py-2.5">
        <a href="#summary" className="flex shrink-0 items-center gap-2" aria-label={t.sidebar.backToTop}>
          <Seal size={24} />
        </a>

        <nav aria-label={t.sidebar.sectionNav} className="nav-fade flex min-w-0 flex-1 gap-1 overflow-x-auto">
          {TABS.map((tab) => {
            const isActive = active === tab.id;
            return (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                aria-current={isActive ? "true" : undefined}
                className="shrink-0 rounded-md px-3 py-1.5 font-mono text-[0.72rem] tracking-[0.02em] whitespace-nowrap transition-colors duration-150"
                style={{
                  color: isActive ? "var(--color-accent-bright)" : "var(--color-text-soft)",
                  backgroundColor: isActive ? "var(--color-accent-wash)" : "transparent",
                }}
              >
                {tab.label}
              </a>
            );
          })}
        </nav>

        <LanguageToggle className="shrink-0" />
      </Container>
    </header>
  );
}
