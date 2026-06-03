# Novel Technologies

Corporate website for **Novel Technologies** — built with [Next.js 15](https://nextjs.org), React 19, TypeScript, and Tailwind CSS v4.

## Pages

| Route       | Description                          |
| ----------- | ------------------------------------ |
| `/`         | Home — hero, services preview, stats |
| `/about`    | Company story, values, team, timeline |
| `/services` | Full service offerings & process     |
| `/careers`  | Open roles & benefits                |
| `/insights` | Blog / articles                      |
| `/contact`  | Contact form & office info           |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start development server (Turbopack)
- `npm run build` — Production build
- `npm run start` — Run production server
- `npm run lint` — Run ESLint

## Project Structure

```
src/
├── app/           # App Router pages
├── components/    # Header, Footer, forms, UI
└── lib/           # Constants & shared data
```

## Customize

Edit company details, navigation, services, jobs, and blog posts in `src/lib/constants.ts`.
