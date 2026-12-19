import { useState } from "react";
import {
  languageColors,
  projectLanguages,
  projects,
  type ProjectLanguage,
} from "@/content/projects";
import { site } from "@/content/site";
import type { Locale, Translation } from "@/content/translations";
import styles from "./Projects.module.css";

type ProjectsProps = { t: Translation["projects"]; locale: Locale };

export function Projects({ t, locale }: ProjectsProps) {
  const [filter, setFilter] = useState<ProjectLanguage | "all">("all");
  const visible =
    filter === "all"
      ? projects
      : projects.filter((project) => project.language === filter);

  return (
    <section id="projetos" className="section">
      <div className={`container ${styles.layout}`}>
        <div className={styles.heading}>
          <div className={styles.headingText}>
            <p className="kicker">{t.kicker}</p>
            <h2 className="sectionTitle">{t.title}</h2>
            <p className={styles.text}>{t.text}</p>
          </div>
          <a href={`${site.github}?tab=repositories`} className="button">
            {t.allRepos}
          </a>
        </div>

        <div role="group" aria-label={t.filterLabel} className={styles.filters}>
          {(["all", ...projectLanguages] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={option === filter}
              onClick={() => setFilter(option)}
            >
              {option === "all" ? t.all : option}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {visible.map((project) => {
            const repo = `${site.github}/${project.name}`;
            return (
              <article key={project.name} className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={`mono ${styles.language}`}>
                    <span
                      className={styles.dot}
                      style={{ background: languageColors[project.language] }}
                    />
                    {project.language}
                  </span>
                  {project.demo && (
                    <span className={styles.badge}>{t.badge}</span>
                  )}
                </div>
                <h3 className={styles.cardTitle}>{project.name}</h3>
                <p className={styles.description}>
                  {project.description[locale]}
                </p>
                <div className={styles.cardLinks}>
                  <a href={repo} aria-label={`${t.code}: ${project.name}`}>
                    {t.code}
                  </a>
                  <a
                    href={`${repo}/archive/HEAD.zip`}
                    aria-label={`${t.zip}: ${project.name}`}
                  >
                    <svg
                      aria-hidden="true"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16" />
                    </svg>
                    {t.zip}
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      aria-label={`${t.demo}: ${project.name}`}
                      className={styles.demo}
                    >
                      {t.demo}
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
