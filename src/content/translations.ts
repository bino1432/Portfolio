export const locales = ["pt", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt";

/** Value of <html lang> for each locale. */
export const htmlLang: Record<Locale, string> = { pt: "pt-BR", en: "en" };

const pt = {
  nav: {
    label: "Principal",
    about: "Sobre",
    projects: "Projetos",
    experience: "Experiência",
    contact: "Contato",
    language: "Idioma",
  },
  hero: {
    kicker: "// Engenheiro de Software · Jaraguá do Sul, SC",
    bio: "Estudante de Engenharia de Software e desenvolvedor web. Construo aplicações sólidas e escaláveis no front-end e no back-end — e aprendo tecnologias novas rápido.",
    cta: "Ver projetos",
    photoAlt: "Foto de Bernardo Zapelini",
    open: "aberto a oportunidades",
  },
  about: {
    kicker: "01. sobre",
    title: "Tecnologias com que trabalho",
    development: "Desenvolvimento",
    automation: "Automação, dados e IoT",
    languages: "Idiomas: Português (nativo) · Inglês (intermediário)",
  },
  projects: {
    kicker: "02. projetos",
    title: "Código aberto — veja, teste e baixe",
    text: "Todos os projetos estão públicos no GitHub. Abra o repositório, rode a demo online quando houver, ou baixe o código em .zip.",
    allRepos: "Todos os repositórios →",
    filterLabel: "Filtrar por linguagem",
    all: "Todos",
    badge: "Demo online",
    code: "Código",
    zip: "Baixar .zip",
    demo: "Ver demo ↗",
  },
  experience: {
    kicker: "03. trajetória",
    title: "Experiência e formação",
    items: [
      {
        date: "out 2024 — set 2025",
        role: "Desenvolvedor de Software · WEG",
        description:
          "Manutenção e evolução do SharePoint, incluindo páginas em React.js; ferramentas em Power Apps para tarefas do dia a dia; RPAs para automatizar processos repetitivos.",
      },
      {
        date: "2025 — 2028",
        role: "Engenharia de Software · Univille",
        description: "Bacharelado em andamento.",
      },
      {
        date: "2023 — 2024",
        role: "Técnico em Desenvolvimento de Sistemas · SESI SENAI",
        description: "Curso técnico concluído.",
      },
    ],
  },
  contact: {
    kicker: "04. contato",
    title: "Vamos construir algo juntos?",
    text: "Aberto a oportunidades, projetos e conversas sobre tecnologia.",
  },
};

export type Translation = typeof pt;

const en: Translation = {
  nav: {
    label: "Main",
    about: "About",
    projects: "Projects",
    experience: "Experience",
    contact: "Contact",
    language: "Language",
  },
  hero: {
    kicker: "// Software Engineer · Jaraguá do Sul, Brazil",
    bio: "Software Engineering student and web developer. I build solid, scalable applications across the front end and back end — and I pick up new technologies fast.",
    cta: "View projects",
    photoAlt: "Photo of Bernardo Zapelini",
    open: "open to opportunities",
  },
  about: {
    kicker: "01. about",
    title: "Technologies I work with",
    development: "Development",
    automation: "Automation, data & IoT",
    languages: "Languages: Portuguese (native) · English (intermediate)",
  },
  projects: {
    kicker: "02. projects",
    title: "Open source — browse, try and download",
    text: "Every project is public on GitHub. Open the repository, try the live demo when there is one, or download the code as a .zip.",
    allRepos: "All repositories →",
    filterLabel: "Filter by language",
    all: "All",
    badge: "Live demo",
    code: "Code",
    zip: "Download .zip",
    demo: "View demo ↗",
  },
  experience: {
    kicker: "03. journey",
    title: "Experience & education",
    items: [
      {
        date: "Oct 2024 — Sep 2025",
        role: "Software Developer · WEG",
        description:
          "Maintained and improved SharePoint, including React.js pages; built Power Apps tools for daily tasks; created RPAs to automate repetitive processes.",
      },
      {
        date: "2025 — 2028",
        role: "Software Engineering · Univille",
        description: "Bachelor's degree in progress.",
      },
      {
        date: "2023 — 2024",
        role: "Systems Development Technician · SESI SENAI",
        description: "Technical program completed.",
      },
    ],
  },
  contact: {
    kicker: "04. contact",
    title: "Let's build something together",
    text: "Open to opportunities, projects and conversations about technology.",
  },
};

export const translations: Record<Locale, Translation> = { pt, en };
