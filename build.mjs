import { cp, mkdir, rm } from 'node:fs/promises';
const out = new URL('./dist/', import.meta.url);
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const path of ['index.html', 'about.html', 'publications.html', 'public/assets', 'public/documents', 'public/robots.txt', 'public/sitemap.xml']) {
  await cp(new URL(path, import.meta.url), new URL(path.replace(/^public\//, ''), out), { recursive: true });
}
console.log('Static portfolio built successfully.');
