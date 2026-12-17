import { mkdir, copyFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
const vault = process.argv[2];
if (!vault) throw new Error('Usage: npm run install:vault -- /path/to/vault');
const target = resolve(vault, '.obsidian/themes/Solid');
await mkdir(target, { recursive: true });
for (const name of ['theme.css', 'manifest.json']) {
  await copyFile(name, join(target, name));
}
console.log(`Installed Solid in ${target}`);
