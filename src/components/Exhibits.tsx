import { useContent } from "../data/content";
import { useT } from "../i18n/ui";
import { Container } from "./Container";
import { ExhibitCard } from "./ExhibitCard";
import { SectionHeading } from "./SectionHeading";

export function Exhibits() {
  const { projects } = useContent();
  const t = useT();

  return (
    <section id="exhibits" className="border-b py-16 sm:py-24" style={{ borderColor: "var(--color-border)" }}>
      <Container>
        <SectionHeading title={t.exhibits.title} lede={t.exhibits.lede} />
        <div>
          {projects.map((p) => (
            <ExhibitCard key={p.id} project={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}
