# sambhav-portfolio

Personal portfolio of Sambhav Oswal. React 19 + Vite, React Router 7, Tailwind CSS 4, GSAP, Lenis. Deployed on Vercel from `main` (https://sambhav-portfolio-xi.vercel.app).

## Working rules

- **Content lives in `src/data/portfolio.data.js`.** Don't hard-code copy in components.
- **Tailwind v4 CSS variables:** write `text-(--text-secondary)`, not `text-[--text-secondary]`. The bracket form compiles to invalid CSS in v4.
- **Keep the global reset in `@layer base`** (`src/styles/globals.css`). Unlayered, it overrides every Tailwind padding and margin utility.
- **Animations** must leave content visible if GSAP never runs, and respect `useReducedMotion`.
- **Resume:** `public/Sambhav_Oswal_Resume.pdf` and `public/resume-preview.png` are built from `resume-source/resume.html` (headless Edge `--print-to-pdf` and `--screenshot`). Keep it to one page. Keep the phone number off the public copy.

## Planned: Experiences page (`/experiences`)

The navbar already links to it; for now it's a placeholder page.

The idea: a blog of short stories from Sambhav's life, about events, incidents and moments that shaped him. It ties to the site tagline, "Building a life worth re-watching again and again".

- **Each story:** a title, date, place, a few short paragraphs, and 2–4 short chips describing it (for example "Public speaking", "Failure", "Team", "Stage", "Volunteering").
- **List page:** cards with the title, date, first lines and chips. Filter by chip.
- **Detail page:** `/experiences/:slug`.
- **Content:** start as data entries (an `EXPERIENCES` array in `portfolio.data.js`, or one Markdown file per story). Move to MDX only if stories need images or embeds.
- **Tone:** plain and personal, not corporate. Short paragraphs.
