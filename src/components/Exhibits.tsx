import { projects } from "../data/content";
import { Container } from "./Container";
import { ExhibitCard } from "./ExhibitCard";
import { SectionHeading } from "./SectionHeading";

export function Exhibits() {
  return (
    <section id="exhibits" className="border-b py-16 sm:py-24" style={{ borderColor: "var(--color-border)" }}>
      <Container>
        <SectionHeading
          title="dossiers"
          lede="Cinq pièces versées au dossier — chacune avec la sortie réelle de l'outil, pas seulement une description. Trois ouvrent aussi une démonstration contrôlée dans le navigateur, clairement indiquée comme réelle ou simulée."
        />
        <div>
          {projects.map((p) => (
            <ExhibitCard key={p.id} project={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}
