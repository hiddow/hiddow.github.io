import { cp, readdir, writeFile } from 'node:fs/promises';
const root = new URL('../../', import.meta.url);
const dist = new URL('../dist/', import.meta.url);
const allowed = new Set(['index.html', '404.html', 'mark.svg', 'rss.xml', 'posts', 'update-aware-reasoning', 'update-aware-reasoning.html', 'styles']);
const entries = await readdir(dist, { withFileTypes: true });
for (const entry of entries) {
  if (!allowed.has(entry.name)) throw Error('Unexpected build output: ' + entry.name);
}
for (const entry of entries) {
  const suffix = entry.isDirectory() ? '/' : '';
  await cp(new URL(entry.name + suffix, dist), new URL(entry.name + suffix, root), { recursive: true });
}
await writeFile(new URL('.nojekyll', root), '');
