# Grace's website 🍅

A personal site built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

## Getting started

You need [Node.js](https://nodejs.org) (the LTS version) installed.

```bash
npm install     # one time: downloads Astro and Tailwind
npm run dev     # starts the site at http://localhost:4321
```

Leave `npm run dev` running while you work. Every time you save a file, the browser updates.

## Where things live

```
src/
  data/site.ts             <- ALL your content (labs, projects, clubs...). Start here!
  pages/index.astro        <- the homepage: lists the sections in order
  layouts/Layout.astro     <- the <head>: title, fonts, favicon
  styles/global.css        <- colors and fonts (your design tokens)
  components/
    Tomato.astro           <- one watercolor tomato (read the comments!)
    WatercolorFilters.astro <- the SVG filters that make them look painted
    Section.astro          <- shared wrapper: divider + heading + tomato
    Nav, Hero, About, Experience, Portfolio,
    Community, Personal, Updates, Gallery, Footer
public/
  favicon.svg              <- the little tab icon
  images/                  <- put your photos and scanned paintings here
```

## First things to do

1. Open `src/data/site.ts` and replace everything in `[BRACKETS]`.
2. Rewrite the About text in `src/components/About.astro` in your own words.
3. Play with the tomatoes: change colors, sizes and shapes in `vineTomatoes`,
   or change `seed` and `scale` in `WatercolorFilters.astro` and watch them change.

## Using your own paintings

Scan a painting, remove the background, save it as a PNG or WebP in `public/images/`,
then use it anywhere with `<img src="/images/my-tomato.png" alt="" />`.

## Putting it online

The site is hosted on Cloudflare Workers (config in `wrangler.jsonc`).

1. In the [Cloudflare dashboard](https://dash.cloudflare.com), go to
   **Compute > Workers & Pages > Create application** and import this GitHub repo.
2. Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
3. Every push to `main` updates the live site.

## Commands

| Command           | What it does                            |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Run the site locally while you edit     |
| `npm run build`   | Build the final site into `dist/`       |
| `npm run preview` | Preview the built site before deploying |
| `npm run deploy`  | Build and deploy to Cloudflare by hand  |
