# sambhav-portfolio

My portfolio site: projects, leadership and contact, with scroll-driven motion.

<img alt="sambhav-portfolio screenshot" src="https://github.com/user-attachments/assets/f87c531b-6c28-4960-8ff1-f0c22e5d24e0" width="420">

**Live:** https://sambhav-portfolio-xi.vercel.app

## What's in it

- Pages: Home, About, Projects, a detail page per project (`/projects/:id`), Leadership, Contact, and a 404
- Smooth scrolling with Lenis and page animations with GSAP
- A custom cursor and a scroll progress bar
- Respects reduced-motion settings and adjusts for touch devices
- All content lives in one file, `src/data/portfolio.data.js`, so updating the site doesn't mean touching components

## Built with

React 19, Vite, React Router 7, GSAP (`@gsap/react`), Lenis, Tailwind CSS 4 with `clsx` and `tailwind-merge`, Lucide icons.

## Run it locally

```bash
git clone https://github.com/sambhavvoswal/sambhav-portfolio.git
cd sambhav-portfolio
npm install
npm run dev
```
