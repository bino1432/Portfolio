"use client";

import { site } from "@/content/site";
import { translations } from "@/content/translations";
import { About } from "./About";
import { Contact } from "./Contact";
import { Experience } from "./Experience";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Projects } from "./Projects";
import { useLocale } from "./useLocale";

export function Portfolio() {
  const [locale, setLocale] = useLocale();
  const t = translations[locale];

  return (
    <>
      <Header t={t.nav} locale={locale} onLocaleChange={setLocale} />
      <main>
        <Hero t={t.hero} />
        <About t={t.about} />
        <Projects t={t.projects} locale={locale} />
        <Experience t={t.experience} />
        <Contact t={t.contact} />
      </main>
      <footer className="footer">
        <p className="container mono">
          © 2026 {site.fullName} · {site.location}
        </p>
      </footer>
    </>
  );
}
