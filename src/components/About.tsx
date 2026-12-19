import { skills } from "@/content/site";
import type { Translation } from "@/content/translations";
import styles from "./About.module.css";

export function About({ t }: { t: Translation["about"] }) {
  const groups = [
    { title: t.development, items: skills.development },
    { title: t.automation, items: skills.automation },
  ];

  return (
    <section id="sobre" className="section">
      <div className="container split">
        <div className="splitAside">
          <p className="kicker">{t.kicker}</p>
          <h2 className="sectionTitle">{t.title}</h2>
        </div>
        <div className={`splitMain ${styles.groups}`}>
          {groups.map((group) => (
            <div key={group.title} className={styles.group}>
              <h3 className={styles.groupTitle}>{group.title}</h3>
              <ul className={styles.tags}>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
          <p className={styles.languages}>{t.languages}</p>
        </div>
      </div>
    </section>
  );
}
