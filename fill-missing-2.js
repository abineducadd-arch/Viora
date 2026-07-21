import { existsSync, copyFileSync, unlinkSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const BASE = join(__dirname, 'src', 'assets');

const mappings = {
  'products/diamond-band-01.webp': [
    'products/ethereal-eternity-01.webp',
    'products/luminous-halo-01.webp',
    'products/horizon-band-01.webp',
    'products/celestial-solitaire-01.webp',
    'products/aurora-pave-01.webp',
    'gemstones/emerald.webp',
    'gemstones/sapphire.webp',
    'gemstones/ruby.webp',
    'gemstones/diamond.webp'
  ]
};

console.log('=== Filling missing images ===');

for (const [sourceRel, targetsRel] of Object.entries(mappings)) {
  const sourceFile = join(BASE, sourceRel);
  if (!existsSync(sourceFile)) {
    console.error(`Source missing: ${sourceRel}`);
    continue;
  }
  for (const targetRel of targetsRel) {
    const targetFile = join(BASE, targetRel);
    if (!existsSync(targetFile)) {
      copyFileSync(sourceFile, targetFile);
      console.log(`Copied ${sourceRel} -> ${targetRel}`);
    }
  }
}

console.log('=== Finished filling missing images ===');
try { unlinkSync(join(__dirname, 'done-fill-2.txt')) } catch(e){}
import('fs').then(fs => fs.writeFileSync(join(__dirname, 'done-fill-2.txt'), 'done'));

