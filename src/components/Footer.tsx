import { useContent } from "../data/content";
import { useT } from "../i18n/ui";
import { Container } from "./Container";

export function Footer() {
  const { profile } = useContent();
  const t = useT();

  return (
    <footer className="border-t py-6" style={{ borderColor: "var(--color-border)", color: "var(--color-text-soft)" }}>
      <Container className="flex flex-wrap items-center justify-between gap-2 font-mono text-[0.68rem] tracking-wide">
        <span>~/{profile.handle} &middot; {t.footer.eof}</span>
        <a href="#summary" className="transition-colors hover:text-[var(--color-accent-bright)]">
          {t.footer.backToTop}
        </a>
      </Container>
    </footer>
  );
}
