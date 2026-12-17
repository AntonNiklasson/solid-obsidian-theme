import { mkdir, copyFile } from 'node:fs/promises';
await mkdir('dist', { recursive: true });
for (const name of ['theme.css', 'manifest.json']) {
  await copyFile(name, `dist/${name}`);
}
console.log('Built Solid in dist/');
