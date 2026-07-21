
import { existsSync, createWriteStream, mkdirSync, unlinkSync } from 'fs';
import { join, dirname, relative } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const BASE = join(__dirname, 'src', 'assets');

// Create directories
const dirs = ['hero','products','collections','journal','gemstones','lifestyle','banners','testimonials','icons','backgrounds'];
dirs.forEach(d => mkdirSync(join(BASE, d), { recursive: true }));

const logFile = join(__dirname, 'download-log.txt');
import { appendFileSync } from 'fs';
function log(msg) { appendFileSync(logFile, msg + '\n'); }

const delay = ms => new Promise(res => setTimeout(res, ms));

async function download(url, dest) {
  if (existsSync(dest) || existsSync(dest.replace('.jpg', '.webp'))) {
    log(`  [SKIP] ${dest.replace(__dirname, '').replace(/\\/g, '/')} already exists`);
    return;
  }
  
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }

  const file = createWriteStream(dest);
  const stream = res.body;
  
  if (!stream) {
    throw new Error('No body in response');
  }

  for await (const chunk of stream) {
    file.write(chunk);
  }
  
  file.end();
  log(`  [OK]   ${relative(__dirname, dest).replace(/\\/g, '/')}`);
  await delay(1000); // 1 second delay to avoid rate limits
}

const images = [
  // HERO
  ['https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2000&auto=format&fit=crop', 'hero/hero-main.jpg'],
  ['https://images.unsplash.com/photo-1588629737119-3540ebf5139a?q=80&w=2000&auto=format&fit=crop', 'hero/bespoke-hero.jpg'],

  // PRODUCTS
  ['https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=1200&auto=format&fit=crop', 'products/ethereal-eternity-01.jpg'],
  ['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop', 'products/diamond-band-01.jpg'],
  ['https://images.unsplash.com/photo-1599643478514-4a220268cc6a?q=80&w=1200&auto=format&fit=crop', 'products/luminous-halo-01.jpg'],
  ['https://images.unsplash.com/photo-1588629737119-3540ebf5139a?q=80&w=1200&auto=format&fit=crop', 'products/horizon-band-01.jpg'],
  ['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=1200&auto=format&fit=crop', 'products/refined-band-01.jpg'],
  ['https://images.unsplash.com/photo-1584347576571-081e64903328?q=80&w=1200&auto=format&fit=crop', 'products/celestial-solitaire-01.jpg'],
  ['https://images.unsplash.com/photo-1599643477874-5c866f5c5315?q=80&w=1200&auto=format&fit=crop', 'products/aurora-pave-01.jpg'],
  ['https://images.unsplash.com/photo-1615655406736-b3f50ef90f9b?q=80&w=1200&auto=format&fit=crop', 'products/emerald-eternity-01.jpg'],
  ['https://images.unsplash.com/photo-1596740156385-e11de6071911?q=80&w=1200&auto=format&fit=crop', 'products/sapphire-bridal-01.jpg'],
  ['https://images.unsplash.com/photo-1599643478524-fb66f70362f7?q=80&w=1200&auto=format&fit=crop', 'products/soleil-solitaire-02.jpg'],

  // COLLECTIONS
  ['https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=2000&auto=format&fit=crop', 'collections/eternity-collection.jpg'],
  ['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2000&auto=format&fit=crop', 'collections/wedding-bands-collection.jpg'],
  ['https://images.unsplash.com/photo-1596740156385-e11de6071911?q=80&w=2000&auto=format&fit=crop', 'collections/bridal-collection.jpg'],
  ['https://images.unsplash.com/photo-1584347576571-081e64903328?q=80&w=2000&auto=format&fit=crop', 'collections/solitaire-collection.jpg'],
  ['https://images.unsplash.com/photo-1599643477874-5c866f5c5315?q=80&w=2000&auto=format&fit=crop', 'collections/pave-bands-collection.jpg'],
  ['https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2000&auto=format&fit=crop', 'collections/high-jewelry-collection.jpg'],
  ['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2000&auto=format&fit=crop', 'collections/archive-collection.jpg'],

  // JOURNAL
  ['https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=1600&auto=format&fit=crop', 'journal/journal-cover-01.jpg'],
  ['https://images.unsplash.com/photo-1599643477874-5c866f5c5315?q=80&w=1600&auto=format&fit=crop', 'journal/journal-cover-02.jpg'],
  ['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=1600&auto=format&fit=crop', 'journal/journal-cover-03.jpg'],
  ['https://images.unsplash.com/photo-1584347576571-081e64903328?q=80&w=1600&auto=format&fit=crop', 'journal/journal-cover-04.jpg'],

  // GEMSTONES
  ['https://images.unsplash.com/photo-1615655406736-b3f50ef90f9b?q=80&w=800&auto=format&fit=crop', 'gemstones/emerald.jpg'],
  ['https://images.unsplash.com/photo-1596740156385-e11de6071911?q=80&w=800&auto=format&fit=crop', 'gemstones/sapphire.jpg'],
  ['https://images.unsplash.com/photo-1601297746146-563b7e77dbad?q=80&w=800&auto=format&fit=crop', 'gemstones/ruby.jpg'],
  ['https://images.unsplash.com/photo-1584347576571-081e64903328?q=80&w=800&auto=format&fit=crop', 'gemstones/diamond.jpg'],

  // LIFESTYLE
  ['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop', 'lifestyle/lifestyle-minimalist.jpg'],
  ['https://images.unsplash.com/photo-1599643478524-fb66f70362f7?q=80&w=800&auto=format&fit=crop', 'lifestyle/lifestyle-classicist.jpg'],
  ['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop', 'lifestyle/lifestyle-maximalist.jpg'],
  ['https://images.unsplash.com/photo-1601297746146-563b7e77dbad?q=80&w=2000&auto=format&fit=crop', 'lifestyle/editorial-full.jpg'],
  ['https://images.unsplash.com/photo-1596740156385-e11de6071911?q=80&w=800&auto=format&fit=crop', 'lifestyle/stack-portrait-01.jpg'],
  ['https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=800&auto=format&fit=crop', 'lifestyle/stack-portrait-02.jpg'],
  ['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop', 'lifestyle/ring-detail-01.jpg'],
  ['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop', 'lifestyle/ring-detail-02.jpg'],

  // INSTAGRAM
  ['https://images.unsplash.com/photo-1599643478514-4a220268cc6a?q=80&w=400&auto=format&fit=crop', 'lifestyle/instagram-01.jpg'],
  ['https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=400&auto=format&fit=crop', 'lifestyle/instagram-02.jpg'],
  ['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=400&auto=format&fit=crop', 'lifestyle/instagram-03.jpg'],
  ['https://images.unsplash.com/photo-1615655406736-b3f50ef90f9b?q=80&w=400&auto=format&fit=crop', 'lifestyle/instagram-04.jpg'],

  // BACKGROUNDS
  ['https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=2000&auto=format&fit=crop', 'backgrounds/newsletter-bg.jpg'],
];

async function main() {
  log(`\n=== Downloading ${images.length} images ===\n`);
  let ok = 0, skip = 0, fail = 0;
  for (const [url, rel] of images) {
    try {
      const existed = existsSync(join(BASE, rel)) || existsSync(join(BASE, rel).replace('.jpg', '.webp'));
      await download(url, join(BASE, rel));
      if (existed) skip++; else ok++;
    } catch (e) {
      log(`  [ERR] ${rel}: ${e.message}`);
      fail++;
    }
  }
  log(`\n=== Complete: ${ok} downloaded, ${skip} skipped, ${fail} failed ===\n`);
  import('fs').then(fs => fs.writeFileSync(join(__dirname, 'done-download.txt'), 'done'));
}

main();
