# Aymen Bouaoune | Portfolio

Personal portfolio of **Aymen Bouaoune** (Bouaoune Aymen): Full-Stack & Mobile developer, founder of [Wander Agency](https://www.wander-dz.com), and Master 1 Data Science student, based in Sétif, Algeria.

Live: https://aymen.wander-dz.com (English) and https://aymen.wander-dz.com/fr/ (French)

## Stack

- [Astro](https://astro.build): static, fully pre-rendered HTML for fast, indexable pages
- [Three.js](https://threejs.org): custom GLSL particle-sphere hero with simplex-noise displacement, reacting to the pointer and to scroll
- Vanilla TypeScript interactions: 3D tilt cards, a draggable 3D skills sphere, magnetic buttons, split-text reveals
- SEO: schema.org `Person` / `ProfilePage` JSON-LD, hreflang EN/FR, sitemap, Open Graph images, IndexNow

## Develop

```bash
npm install
npm run dev
npm run build
```

Content lives in `src/lib/content.ts` (EN + FR) and `src/lib/site.ts` (links, contact).

Optional search-console verification: set `PUBLIC_GOOGLE_SITE_VERIFICATION` and/or `PUBLIC_BING_SITE_VERIFICATION` in Vercel and redeploy.
