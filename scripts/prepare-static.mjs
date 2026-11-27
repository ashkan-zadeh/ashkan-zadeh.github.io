import { cp, mkdir } from 'node:fs/promises';

await mkdir(new URL('../public/', import.meta.url), { recursive: true });

const paths = ['asset', 'css', 'data', 'js', 'CNAME', '.nojekyll'];
await Promise.all(paths.map((path) => cp(
  new URL(`../${path}`, import.meta.url),
  new URL(`../public/${path}`, import.meta.url),
  { recursive: true, filter: (source) => !source.endsWith('/.DS_Store') },
)));
