# Portfolio

Personal portfolio of **Bernardo P. Zapelini**: who I am, the technologies I work with, my open source projects and my experience.

## Features

- **Portuguese and English**, switched from the header and remembered between visits
- **Project list** with a filter by language and links to the code, the `.zip` download and the live demo when there is one
- **Responsive** layout, from phone to desktop
- **Statically generated**, with an optimized photo and self-hosted fonts

## Built with

- [Next.js](https://nextjs.org) (App Router) and [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- CSS Modules

## Running locally

You need [Node.js](https://nodejs.org) 22.13 or newer.

```bash
git clone https://github.com/bino1432/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Then open <http://localhost:3000>.

| Command         | What it does                       |
| --------------- | ---------------------------------- |
| `npm run dev`   | Starts the development server      |
| `npm run build` | Creates the production build       |
| `npm start`     | Serves the production build        |
| `npm run lint`  | Checks the code with ESLint        |

## Project structure

```text
src/
├── app/          # Layout, page, global styles and icon
├── components/   # One component (and CSS Module) per section
└── content/      # All the text and data shown on the page
```

## Updating the content

Everything shown on the page lives in `src/content`, so most updates don't touch the components:

| File              | Content                                        |
| ----------------- | ---------------------------------------------- |
| `site.ts`         | Name, email, social links and technologies     |
| `translations.ts` | Page text and experience, in both languages    |
| `projects.ts`     | Projects and the languages used in the filter  |
| `bernardo.jpg`    | Photo (4:5 ratio)                              |

To add a project, add an entry to the `projects` list. `name` must match the GitHub repository name, because the code and download links are built from it:

```ts
{
  name: "My-Repository",
  language: "TypeScript",
  description: {
    pt: "Descrição do projeto.",
    en: "Project description.",
  },
  demo: "https://example.com", // optional
}
```

For a new language, also add its color to `languageColors` in the same file.

## Deploying

The site needs no environment variables. On [Vercel](https://vercel.com/new), import the repository and deploy with the default settings.

## Contact

- Email: [bernardozplz@gmail.com](mailto:bernardozplz@gmail.com)
- LinkedIn: [bernardo-zapelini](https://www.linkedin.com/in/bernardo-zapelini/)
- GitHub: [@bino1432](https://github.com/bino1432)
