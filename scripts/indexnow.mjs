/**
 * Submit all sitemap URLs to IndexNow (Bing, Yandex, Naver, Seznam) after deployment.
 * Usage: npm run indexnow
 */
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'workstatement.com';
const KEY = '7f9b2c4e8a1d6f3b9c5e2a4d8f1b7c3e';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve('dist/sitemap-0.xml');

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('dist/sitemap-0.xml not found. Run `npm run build` first.');
  process.exit(1);
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf-8');
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
urls.push(`https://${HOST}/llms.txt`, `https://${HOST}/llms-full.txt`);

console.log(`Submitting ${urls.length} URLs to IndexNow (${HOST})...`);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  }),
});

console.log(`IndexNow response: ${res.status} ${res.statusText}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
