import { execSync } from 'child_process';
import { readdirSync, statSync, unlinkSync } from 'fs';
import { join, dirname, extname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Ensure sharp is installed
let sharp;
try {
  sharp = (await import('sharp')).default;
} catch (e) {
  console.log('Installing sharp...');
  execSync('npm install sharp --no-save', { stdio: 'inherit', cwd: __dirname });
  sharp = (await import('sharp')).default;
}

const assetsDir = join(__dirname, 'src', 'assets');

async function processDirectory(dir) {
  const files = readdirSync(dir);
  for (const file of files) {
    const fullPath = join(dir, file);
    if (statSync(fullPath).isDirectory()) {
      await processDirectory(fullPath);
    } else if (extname(fullPath).toLowerCase() === '.jpg' || extname(fullPath).toLowerCase() === '.jpeg') {
      const webpPath = fullPath.replace(/\.jpe?g$/i, '.webp');
      console.log(`Converting: ${file} -> .webp`);
      await sharp(fullPath)
        .webp({ quality: 80 })
        .toFile(webpPath);
      unlinkSync(fullPath);
      console.log(`Deleted original: ${file}`);
    }
  }
}

async function main() {
  console.log('=== Starting WebP conversion ===');
  await processDirectory(assetsDir);
  console.log('=== Finished WebP conversion ===');
  import('fs').then(fs => fs.writeFileSync(join(__dirname, 'done-convert.txt'), 'done'));
}

main().catch(console.error);
