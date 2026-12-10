import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { useContent } from "../data/content";
import { useT } from "../i18n/ui";
import { Container } from "./Container";
import { TagPill } from "./TagPill";

function WhoamiPanel() {
  const { profile, projects } = useContent();
  const t = useT();
  const FACTS: [string, string][] = [
    [t.hero.whoami.role, t.hero.whoami.roleVal],
    [t.hero.whoami.focus, t.hero.whoami.focusVal],
    [t.hero.whoami.location, profile.location.toLowerCase()],
    [t.hero.whoami.ctf, t.hero.whoami.ctfVal],
    [t.hero.whoami.htbCpts, t.hero.whoami.htbCptsVal],
    [t.hero.whoami.exhibits, t.hero.whoami.exhibitsVal(projects.length)],
  ];

  return (
    <div
      className="w-80 rounded-lg border font-mono text-xs"
      style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-bg-sunken)" }}
    >
      <div className="flex items-center gap-1.5 border-b px-4 py-2.5" style={{ borderColor: "var(--color-border)" }}>
        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "#ff5f57" }} />
        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "#febc2e" }} />
        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "#28c840" }} />
        <span className="ml-2 text-[0.68rem]" style={{ color: "var(--color-text-soft)" }}>
          whoami
        </span>
      </div>
      <dl className="space-y-1.5 px-4 py-4">
        {FACTS.map(([k, v]) => (
          <div key={k} className="flex gap-3">
            <dt className="w-24 shrink-0" style={{ color: "var(--color-text-soft)" }}>
              {k}
            </dt>
            <dd style={{ color: "var(--color-accent-bright)" }}>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Hero() {
  const { profile } = useContent();
  const t = useT();

  return (
    <section id="summary" className="grid-texture relative overflow-hidden border-b" style={{ borderColor: "var(--color-border)" }}>
      <Container className="relative z-10 flex flex-col gap-10 pt-12 pb-14 sm:pt-16 sm:pb-20 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
        <div className="min-w-0 lg:max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="mb-6 flex flex-wrap gap-2"
          >
            {profile.badges.map((b) => (
              <TagPill key={b} label={b} />
            ))}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-mono text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
            style={{ color: "var(--color-text)" }}
          >
            <span style={{ color: "var(--color-text-soft)" }}>~/</span>
            {profile.name.toLowerCase().replace(" ", "_")}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-5 text-base leading-relaxed sm:text-lg"
            style={{ color: "var(--color-text-soft)" }}
          >
            {profile.abstract}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#exhibits"
              className="inline-flex items-center gap-2 px-5 py-3 font-mono text-sm font-semibold tracking-[0.04em] transition-transform duration-150 hover:-translate-y-0.5"
              style={{ backgroundColor: "var(--color-accent)", color: "#0a0a12" }}
            >
              {t.hero.viewExhibits}
            </a>
            <a
              href={profile.cvHref}
              download
              className="inline-flex items-center gap-2 border px-5 py-2.5 font-mono text-sm font-semibold tracking-[0.04em] transition-colors duration-150 hover:bg-[var(--color-accent-wash)]"
              style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
            >
              <Download size={15} strokeWidth={2.25} />
              {t.hero.downloadCv}
            </a>
            <a
              href={profile.cvHrefOther}
              download
              className="inline-flex items-center gap-1.5 px-2 py-2.5 font-mono text-xs tracking-[0.04em] underline decoration-dashed underline-offset-4 transition-colors duration-150 hover:text-[var(--color-accent-bright)]"
              style={{ color: "var(--color-text-soft)" }}
            >
              {t.hero.cvOtherLang}
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="hidden shrink-0 lg:block"
        >
          <WhoamiPanel />
        </motion.div>
      </Container>
    </section>
  );
}
