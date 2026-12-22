import type { Locale } from "./translations";

/** Color of each language's dot. The filter buttons are built from these keys. */
export const languageColors = {
  TypeScript: "#4FA3FF",
  Java: "#E8913A",
  JavaScript: "#F1E05A",
};

export type ProjectLanguage = keyof typeof languageColors;

export const projectLanguages = Object.keys(
  languageColors,
) as ProjectLanguage[];

export type Project = {
  /** Exact GitHub repository name: the code and .zip links are built from it. */
  name: string;
  language: ProjectLanguage;
  description: Record<Locale, string>;
  demo?: string;
};

export const projects: Project[] = [
  {
    name: "Secret-Base",
    language: "TypeScript",
    description: {
      pt: "Projeto pessoal: um site de gerenciamento de tarefas.",
      en: "A personal project: a task management website.",
    },
    demo: "https://secret-base-ten.vercel.app ",
  },
  {
    name: "Jojodle",
    language: "TypeScript",
    description: {
      pt: "Jogo de adivinhação no estilo “Loldle” e “Pokedle”, com o tema de JoJo.",
      en: "A guessing game in the style of “Loldle” and “Pokedle”, with a JoJo theme.",
    },
    demo: "https://jojodle-jet.vercel.app",
  },
  {
    name: "CloudComputing_Project",
    language: "Java",
    description: {
      pt: "Projeto de Cloud desenvolvido no curso de Programação de Sistemas.",
      en: "Cloud project built during the Systems Programming course.",
    },
  },
  {
    name: "Angular-TypeScript",
    language: "TypeScript",
    description: {
      pt: "Projeto básico para explorar as funcionalidades do Angular.",
      en: "A basic project to explore Angular features.",
    },
  },
  {
    name: "Programacao_JAVA",
    language: "Java",
    description: {
      pt: "Códigos Java do curso de Programação de Sistemas WEG.",
      en: "Java code from the WEG Systems Programming course.",
    },
  },
  {
    name: "JAVA_Threads",
    language: "Java",
    description: {
      pt: "Exemplos de código usando Threads em Java.",
      en: "Code samples using threads in Java.",
    },
  },
  {
    name: "ListaDeTarefasPWA",
    language: "JavaScript",
    description: {
      pt: "Lista de tarefas como Progressive Web App (PWA).",
      en: "A to-do list built as a Progressive Web App (PWA).",
    },
  },
];
