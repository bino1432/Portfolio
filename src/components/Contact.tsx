import { site } from "@/content/site";
import type { Translation } from "@/content/translations";
import styles from "./Contact.module.css";

export function Contact({ t }: { t: Translation["contact"] }) {
  return (
    <section id="contato" className="section">
      <div className={`container ${styles.contact}`}>
        <p className="kicker">{t.kicker}</p>
        <h2 className={styles.title}>{t.title}</h2>
        <p className={styles.text}>{t.text}</p>
        <div className={styles.actions}>
          <a href={`mailto:${site.email}`} className="button buttonPrimary">
            {site.email}
          </a>
          <a href={site.github} className="button">
            GitHub
          </a>
          <a href={site.linkedin} className="button">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
