# Aditi Hundre — Developer Portfolio

Personal portfolio website for **Aditi Hundre** (B.E. Computer Science & Engineering, Class of 2027, Jain College of Engineering & Research, Belagavi).

## Architecture

- **Framework**: React 19 + TypeScript + Vite + Tailwind CSS v4
- **Content Source**: [`portfolio_content.md`](./portfolio_content.md) — parsed at build/dev time via [`src/lib/parsePortfolioContent.ts`](./src/lib/parsePortfolioContent.ts) so content can be updated in plain Markdown without editing React code.
- **Routing**: Client-side routing via `react-router-dom` with lazy-loaded project detail pages (`/projects/:slug`) and visual system architecture diagrams.

## Updating Content

Edit [`portfolio_content.md`](./portfolio_content.md) to update:
- Personal & contact details (LinkedIn, Email, GitHub, Resume PDF)
- Education & Hackathon achievements (with `certificateImage` and `eventPhoto` paths)
- Projects & dedicated detail pages
- IJERT Research publication metadata
- Internships, Technical Skills, and Certifications

## Local Development

```bash
npm install
npm run dev
```

## Typecheck & Production Build

```bash
npm run lint
npm run build
```
