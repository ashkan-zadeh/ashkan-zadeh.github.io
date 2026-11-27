# Ashkan Yousefi Zadeh

Research portfolio for [ashk4n.me](https://ashk4n.me), built with Next.js, Tailwind CSS and Motion. The layout adapts the split hero, theme switcher and featured project cards from the [CodeBucks portfolio starter](https://github.com/codebucks27/Next.js-Developer-Portfolio-Starter-Code).

## Local development

Requires Node.js 20.9 or later. The Pages workflow uses Node.js 22.

```bash
npm ci
npm run dev
```

## Static build

```bash
npm run build
npm run serve
```

The build exports to `out/` for GitHub Pages. The preparation step copies existing public assets into `public/` so paper, CV, poster, video and feed URLs continue to resolve. The scheduled news workflow still updates the source files in `data/`, which the next build picks up.

Update research, publications and profile links in `src/lib/portfolio.js`. The primary pages live in `src/app/`.
