# Portfolio

Product & UI design portfolio. Vite + React + TypeScript, Tailwind CSS v4,
[shadcn/ui](https://ui.shadcn.com) on Base UI (`base-nova` style), and
[GSAP](https://gsap.com) for motion. Deployed to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `main`.

## Edit content

All copy and case studies live in `src/content/site.ts`. Entries marked
`PLACEHOLDER` (and case studies with `placeholder: true`) are guesses to replace.

## Run locally

```sh
npm install
npm run dev
```

## Add shadcn components

```sh
npx shadcn@latest add tooltip
```

Components land in `src/components/ui/`.

## Motion

GSAP plugins are registered once in `src/lib/gsap.ts`. Each section animates
inside `gsap.matchMedia()` with `prefers-reduced-motion: no-preference`, so
people who turn motion off get a static page.

## Deploy

1. Push to a GitHub repository on the `main` branch.
2. In the repo, go to Settings → Pages and set Source to **GitHub Actions**.
3. The site appears at `https://<user>.github.io/<repo>/` (or at the root for a
   repo named `<user>.github.io`).
