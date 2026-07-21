import { existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __dirname = dirname(fileURLToPath(import.meta.url));

// We support checking both the original directory and the current conversation brain directory.
const sourceDirs = [
  'C:\\Users\\asus\\.gemini\\antigravity-ide\\brain\\917315e1-3776-43f0-b2c2-688af7c40262',
  'C:\\Users\\asus\\.gemini\\antigravity-ide\\brain\\c99e095b-2050-4dbb-92a5-d54375eb8b7a'
];

const targetBaseDir = join(__dirname, 'src', 'assets');

const images = [
  // Products from add-new-images.js
  { file: 'media__1783493464502.jpg', targetName: 'royal-emerald-ring', subDir: 'products' },
  { file: 'media__1783493464521.jpg', targetName: 'sculpted-gold-band', subDir: 'products' },
  { file: 'media__1783493464661.jpg', targetName: 'vintage-emerald-solitaire', subDir: 'products' },
  { file: 'media__1783493464687.jpg', targetName: 'chunky-gold-stack', subDir: 'products' },
  { file: 'media__1783493464692.jpg', targetName: 'emerald-pave-band', subDir: 'products' },

  // Products from add-new-images2.js
  { file: 'media__1783493886186.jpg', targetName: 'colorful-stack-01', subDir: 'products' },
  { file: 'media__1783493886205.jpg', targetName: 'colorful-stack-02', subDir: 'products' },

  // Lifestyle from add-new-images3.js
  { file: 'media__1783494283122.jpg', targetName: 'lifestyle-minimalist', subDir: 'lifestyle' },
  { file: 'media__1783494283146.jpg', targetName: 'lifestyle-classicist', subDir: 'lifestyle' },
  { file: 'media__1783494283175.jpg', targetName: 'lifestyle-maximalist', subDir: 'lifestyle' }
];

async function processImages() {
  for (const img of images) {
    let sourcePath = null;
    for (const sDir of sourceDirs) {
      const p = join(sDir, img.file);
      if (existsSync(p)) {
        sourcePath = p;
        break;
      }
    }

    const targetDir = join(targetBaseDir, img.subDir);
    const targetWebpPath = join(targetDir, img.targetName + '.webp');

    if (sourcePath) {
      console.log(`Processing ${img.file} from ${sourcePath}...`);
      await sharp(sourcePath)
        .webp({ quality: 85 })
        .toFile(targetWebpPath);
      console.log(`Saved as ${targetWebpPath}`);
    } else {
      // If the webp already exists in target destination, we can log that it's already generated.
      if (existsSync(targetWebpPath)) {
        console.log(`WebP already exists at ${targetWebpPath}`);
      } else {
        console.error(`File not found: ${img.file} in any source directories.`);
      }
    }
  }
}

processImages().catch(console.error);
