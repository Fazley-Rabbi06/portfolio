# Fazley Rabbi — Portfolio

Personal portfolio website showcasing my work as a Software Engineer specializing in scalable backend systems with Java and Spring Boot.

**Live site:** [fazley-rabbi.vercel.app](https://portfolio-eight-inky-76.vercel.app/)

## Connect

| | |
|---|---|
| **LinkedIn** | [linkedin.com/in/fazley-rabbi06](https://linkedin.com/in/fazley-rabbi06) |
| **GitHub** | [github.com/Fazley-Rabbi06](https://github.com/Fazley-Rabbi06) |
| **LeetCode** | [leetcode.com/u/fazley-rabbi](https://leetcode.com/u/fazley-rabbi) |
| **Email** | [rabbifazaly@gmail.com](mailto:rabbifazaly@gmail.com) |

## Features

- Interactive 3D particle background built with Three.js
- Scroll-triggered fade-in animations using Intersection Observer
- Spotlight effect that follows the cursor on desktop
- Fully responsive layout with a mobile navigation menu
- Optimized mobile experience — reduced particles, no mouse tracking, no spotlight
- SEO-ready metadata and Open Graph tags

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| 3D Graphics | Three.js |
| Font | Inter (Google Fonts) |

## Getting Started

```bash
git clone https://github.com/Fazley-Rabbi06/fazley-portfolio.git
cd fazley-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
fazley-portfolio/
├── public/
│   ├── profile.jpg
│   └── Resume-Fazley-Rabbi.pdf
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   └── fonts/
│   └── components/
│       └── ThreeBackground.tsx
├── tailwind.config.ts
├── next.config.mjs
└── package.json
```

## Sections

1. **Hero** — Name, title, and call-to-action buttons
2. **About** — Bio and profile photo
3. **Skills** — Technical skills organized by category
4. **Experience** — Work history at eGeneration PLC, REVE Systems, and BJIT Group
5. **Projects** — Key projects with tech stack and highlights
6. **Education & Certifications** — BSc from BUP and professional certifications
7. **Competitive Programming** — LeetCode stats
8. **Contact** — Email and social links

## Deployment

The easiest way to deploy is on [Vercel](https://vercel.com):

```bash
npx vercel
```

Or push to GitHub and connect the repository to Vercel for automatic deployments on every push.

## License

This project is personal and not open for contributions.
