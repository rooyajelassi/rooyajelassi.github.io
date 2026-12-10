import { useLanguage } from "../lib/LanguageContext";
import { contentEn } from "./content.en";
import { contentFr } from "./content.fr";

export * from "./types";

const byLang = { en: contentEn, fr: contentFr };

export function useContent() {
  const { lang } = useLanguage();
  return byLang[lang];
}
