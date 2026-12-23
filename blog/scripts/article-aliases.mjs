import { copyFile, mkdir } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const source = new URL('update-aware-reasoning/index.html', dist);
const folder = new URL('posts/update-aware-reasoning/', dist);
await mkdir(folder, { recursive: true });
await Promise.all([
  copyFile(source, new URL('index.html', folder)),
  copyFile(source, new URL('update-aware-reasoning.html', dist)),
]);
