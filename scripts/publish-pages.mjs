import { cp, mkdir, readFile, readdir, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distRoot = path.join(projectRoot, 'dist');
const distAssets = path.join(distRoot, 'assets');
const rootAssets = path.join(projectRoot, 'assets');
const builtPage = path.join(distRoot, 'app.html');
const builtHtml = (await readFile(builtPage, 'utf8')).replace(/\r\n/g, '\n');

await writeFile(path.join(distRoot, 'index.html'), builtHtml);
await writeFile(path.join(projectRoot, 'index.html'), builtHtml);
await mkdir(rootAssets, { recursive: true });
for (const file of await readdir(rootAssets)) {
  if (/^app-[\w-]+\.(js|css)$/.test(file)) {
    await unlink(path.join(rootAssets, file));
  }
}
await cp(distAssets, rootAssets, { recursive: true, force: true });
