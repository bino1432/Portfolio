import Image from "next/image";
import photo from "@/content/bernardo.jpg";
import { site } from "@/content/site";
import type { Translation } from "@/content/translations";
import styles from "./Hero.module.css";

export function Hero({ t }: { t: Translation["hero"] }) {
  return (
    <section id="topo" className={`container ${styles.hero}`}>
      <div className={styles.intro}>
        <p className="kicker">{t.kicker}</p>
        <h1 className={styles.name}>{site.name}</h1>
        <p className={styles.bio}>{t.bio}</p>
        <div className={styles.actions}>
          <a href="#projetos" className="button buttonPrimary">
            {t.cta}
          </a>
          <a href={site.github} className="button">
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5Z" />
            </svg>
            {site.github.replace("https://", "")}
          </a>
          <a href={site.linkedin} className="button">
            LinkedIn
          </a>
        </div>
      </div>
      <div className={styles.photoColumn}>
        <figure className={styles.figure}>
          <div className={styles.frame}>
            <Image
              src={photo}
              alt={t.photoAlt}
              sizes="320px"
              preload
              className={styles.photo}
            />
          </div>
          <figcaption className={`mono ${styles.caption}`}>
            {t.open}
            <span className="accent" aria-hidden="true">
              {" ●"}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
