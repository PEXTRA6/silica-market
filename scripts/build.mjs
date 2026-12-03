import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
await mkdir(new URL('assets/', output), { recursive: true });
await mkdir(new URL('data/', output), { recursive: true });
for (const name of ['index.html', 'styles.css', 'app.js', 'snapshots.js', 'assets/favicon.svg', 'data/universe.json']) {
  await copyFile(new URL(name, root), new URL(name, output));
}
const universe = JSON.parse(await readFile(new URL('data/universe.json', root), 'utf8'));
const symbols = [...universe.stocks, ...universe.etfs].map(item => item.symbol);
if (new Set(symbols).size !== symbols.length) throw new Error('Duplicate universe symbols');
const browserData = `window.SILICA_UNIVERSE = ${JSON.stringify(universe)};\n`;
await writeFile(new URL('data/universe.js', output), browserData);
await writeFile(new URL('data/universe.js', root), browserData);
await writeFile(new URL('.nojekyll', output), '');
console.log(`Built ${universe.stocks.length} companies and ${universe.etfs.length} ETFs → ${fileURLToPath(output)}`);
