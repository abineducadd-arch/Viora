import { existsSync, copyFileSync, unlinkSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const BASE = join(__dirname, 'src', 'assets');

const mappings = {
  // HERO
  'hero/hero-main.webp': ['hero/bespoke-hero.webp'],
  
  // PRODUCTS
  'products/diamond-band-01.webp': [
    'products/ethereal-eternity-01.webp',
    'products/luminous-halo-01.webp',
    'products/horizon-band-01.webp',
    'products/celestial-solitaire-01.webp',
    'products/aurora-pave-01.webp'
  ],
  'products/refined-band-01.webp': [
    'products/emerald-eternity-01.webp',
    'products/sapphire-bridal-01.webp',
    'products/soleil-solitaire-02.webp'
  ],

  // COLLECTIONS
  'collections/wedding-bands-collection.webp': [
    'collections/eternity-collection.webp',
    'collections/bridal-collection.webp'
  ],
  'collections/high-jewelry-collection.webp': [
    'collections/solitaire-collection.webp'
  ],
  'collections/archive-collection.webp': [
    'collections/pave-bands-collection.webp'
  ],

  // JOURNAL
  'journal/journal-cover-03.webp': [
    'journal/journal-cover-01.webp',
    'journal/journal-cover-02.webp',
    'journal/journal-cover-04.webp'
  ],

  // GEMSTONES (Using products as fallback since no gems downloaded)
  'products/diamond-band-01.webp': [
    'gemstones/emerald.webp',
    'gemstones/sapphire.webp',
    'gemstones/ruby.webp',
    'gemstones/diamond.webp'
  ],

  // LIFESTYLE
  'lifestyle/lifestyle-minimalist.webp': [
    'lifestyle/lifestyle-classicist.webp',
    'lifestyle/editorial-full.webp',
    'lifestyle/stack-portrait-01.webp'
  ],
  'lifestyle/lifestyle-maximalist.webp': [
    'lifestyle/stack-portrait-02.webp'
  ],
  
  // INSTAGRAM
  'lifestyle/instagram-03.webp': [
    'lifestyle/instagram-01.webp',
    'lifestyle/instagram-02.webp',
    'lifestyle/instagram-04.webp'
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
try { unlinkSync(join(__dirname, 'done-fill.txt')) } catch(e){}
import('fs').then(fs => fs.writeFileSync(join(__dirname, 'done-fill.txt'), 'done'));
