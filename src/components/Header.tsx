import { locales, type Locale, type Translation } from "@/content/translations";
import styles from "./Header.module.css";

type HeaderProps = {
  t: Translation["nav"];
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
};

export function Header({ t, locale, onLocaleChange }: HeaderProps) {
  return (
    <header className={styles.header}>
      <nav aria-label={t.label} className={`container ${styles.nav}`}>
        <a href="#topo" className={`mono ${styles.brand}`}>
          ~/bernardo<span className="accent">_</span>
        </a>
        <div className={styles.links}>
          <a href="#sobre">{t.about}</a>
          <a href="#projetos">{t.projects}</a>
          <a href="#experiencia">{t.experience}</a>
          <a href="#contato">{t.contact}</a>
          <div role="group" aria-label={t.language} className={styles.toggle}>
            {locales.map((option) => (
              <button
                key={option}
                type="button"
                className="mono"
                aria-pressed={option === locale}
                onClick={() => onLocaleChange(option)}
              >
                {option.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
