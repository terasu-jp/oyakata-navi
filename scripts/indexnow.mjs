// 今日（日本時間）公開・更新した記事と一覧ページを IndexNow（Bing など）に通知する。
// デプロイ後に実行。失敗してもサイト公開は止めない。
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const HOST = 'oyakata.terasu.jpn.com';
const key = fs.readdirSync(path.join(ROOT, 'public')).find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.replace('.txt', '');
if (!key) { console.log('IndexNow キーがありません'); process.exit(0); }
const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
const dir = path.join(ROOT, 'src/content/kiji');
const urls = new Set();
for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
  const m = fs.readFileSync(path.join(dir, f), 'utf8').match(/^---\n([\s\S]*?)\n---/);
  if (!m) continue;
  const fm = yaml.load(m[1]);
  if (fm.draft) continue;
  if (new Date(fm.updated).toISOString().slice(0, 10) === today) urls.add(`https://${HOST}/kiji/${f.replace(/\.mdx?$/, '')}/`);
}
if (!urls.size) { console.log('今日更新した記事はありません'); process.exit(0); }
urls.add(`https://${HOST}/`); urls.add(`https://${HOST}/kiji/`);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${key}.txt`, urlList: [...urls] }),
});
console.log(`IndexNow ${res.status}: ${[...urls].join(' ')}`);
