# Anil Chauhan: Projects

A portfolio website showing my web apps, mobile apps and AI tools.

Built with React 19, TypeScript, Vite and Tailwind CSS v4, and hosted on Netlify.

## Features

- A page for every project, in its own colours, with the problem, how it works and the design decisions
- One hands-on section made for each of Storyloom, Edu Pulse and Pauseframe, in `src/components/signatures/`
- Small working demos of three apps, in `src/components/demos/`
- Home page hero with an auto-playing, swipeable deck of every project, tinted to match the one in front
- Short, silent screen recordings that play while on screen, and wait for a press of play when the visitor prefers reduced motion or saves data
- A title, description and share image for every page, plus a sitemap and a 404 page, written during the build by `plugins/pages.ts`
- Quick search with Ctrl/Cmd + K, plus category and technology filters
- Contact form handled by Netlify Forms
- Optional AI chat about the projects, using Gemini through a Netlify Function so the key stays on the server
- Dark and light themes

## Add or edit a project

1. Put the images in `public/projects/`.
2. Add an entry to `src/data/projects.ts`. The first image is the cover. Write only what the code really does in `story`.
3. Optional: add its colours to `src/data/tones.ts`, and a 1200×630 share image named `public/og/<project id>.jpg`. Without one, the page shares the home image.
4. Set `liveUrl` only for a page that opens, and `githubRepo` only for a public repository.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Other commands: `npm run build`, `npm run preview` and `npm run lint` (type-check).

The contact form and AI chat need Netlify, so they do not work with `npm run dev`.

## Deploy to Netlify

1. In Netlify, choose **Add new project > Import an existing project** and select this repository. The build settings come from `netlify.toml`.
2. In the project's **Forms** page, enable form detection, then deploy again.
3. Optional: add `GEMINI_API_KEY` under **Environment variables** and deploy again to turn on the AI chat. Without it, the chat button is hidden.

## License

[MIT](LICENSE) © Anil Chauhan
