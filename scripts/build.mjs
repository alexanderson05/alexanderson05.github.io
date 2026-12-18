import { cp, mkdir, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ogCoverPngBase64 } from './og-cover-data.mjs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(root, 'dist');

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

for (const entry of ['index.html', '404.html', 'resume.html', '.nojekyll']) {
  await cp(join(root, entry), join(dist, entry));
}
await cp(join(root, 'src'), join(dist, 'src'), { recursive: true });
await cp(join(root, 'public'), dist, { recursive: true });
await mkdir(join(dist, 'assets'), { recursive: true });
await writeFile(join(dist, 'assets/og-cover.png'), Buffer.from(ogCoverPngBase64, 'base64'));

const required = [
  'index.html', '404.html', 'robots.txt', 'sitemap.xml', 'site.webmanifest',
  'assets/favicon.svg', 'assets/og-cover.png', 'assets/alex-anderson-resume.pdf', 'resume.html', 'src/styles/main.css',
  'src/scripts/app.js', 'src/locales/en.js', 'src/locales/fa.js'
];
for (const file of required) {
  const info = await stat(join(dist, file));
  if (!info.isFile() || info.size === 0) throw new Error(`Missing or empty build output: ${file}`);
}
console.log(`Built Alex Anderson website in ${dist}`);
