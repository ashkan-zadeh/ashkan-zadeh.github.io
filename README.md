# Ashkan Yousefi Zadeh

Research portfolio for [ashk4n.me](https://ashk4n.me), built with Next.js. The design ports the [MIT-licensed theme from Quilee Simeon’s portfolio](https://github.com/qsimeon/qsimeon.github.io), including the design tokens and editorial layout. The homepage uses a custom animation of a vehicle with LiDAR and radar returns. See [LICENSE-qsimeon](LICENSE-qsimeon) for its licence.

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
