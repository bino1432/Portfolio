import type { Translation } from "@/content/translations";
import styles from "./Experience.module.css";

export function Experience({ t }: { t: Translation["experience"] }) {
  return (
    <section id="experiencia" className="section">
      <div className="container split">
        <div className="splitAside">
          <p className="kicker">{t.kicker}</p>
          <h2 className="sectionTitle">{t.title}</h2>
        </div>
        <div className="splitMain">
          {t.items.map((item) => (
            <div key={item.role} className={styles.item}>
              <p className={`mono ${styles.date}`}>{item.date}</p>
              <div className={styles.details}>
                <h3 className={styles.role}>{item.role}</h3>
                <p className={styles.description}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
