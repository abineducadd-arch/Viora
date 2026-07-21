const fs = require('fs');
const path = require('path');
const https = require('https');

const dir = path.join(__dirname, 'src', 'assets', 'images');
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        return download(response.headers.location, dest).then(resolve).catch(reject);
      }
      const file = fs.createWriteStream(dest);
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
};

async function main() {
  await download("https://images.unsplash.com/photo-1770371915388-d90e6b84335e?crop=entropy&cs=tinysrgb&fit=max&fm=webp&q=80&w=900", path.join(dir, 'journal-1.webp'));
  await download("https://images.unsplash.com/photo-1570653321841-462dd6268561?crop=entropy&cs=tinysrgb&fit=max&fm=webp&q=80&w=900", path.join(dir, 'journal-2.webp'));
  await download("https://images.unsplash.com/photo-1773134290548-e86562f13a7f?crop=entropy&cs=tinysrgb&fit=max&fm=webp&q=80&w=900", path.join(dir, 'journal-3.webp'));
  console.log('Done downloading');
}
main();
