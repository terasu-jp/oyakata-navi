// 記事の共有画像（OGP、1200x630）を public/og/<slug>.jpg に作る。LINE などで記事が共有されたときに出る。
// 使い方: node scripts/og.mjs            画像がまだない記事の分だけ作る
//         node scripts/og.mjs <slug>...  タイトルを変えた記事などを作り直す（default はサイト共通の画像）
// playwright は毎朝の作業環境に入っているものを使うので package.json には入れていない（公開時のビルドでは動かさない）。
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import yaml from 'js-yaml';

const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const KIJI = path.join(ROOT, 'src/content/kiji');
const OUT = path.join(ROOT, 'public/og');
const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

const pages = { default: '一人親方の特別教育、何が要る？30秒で診断' };
for (const f of fs.readdirSync(KIJI).filter((f) => f.endsWith('.mdx'))) {
  const fm = yaml.load(fs.readFileSync(path.join(KIJI, f), 'utf8').split('\n---')[0].replace(/^---\n/, ''));
  if (!fm.draft) pages[f.replace(/\.mdx$/, '')] = fm.title;
}
const asked = process.argv.slice(2);
for (const s of asked) if (!pages[s]) throw new Error(`記事がありません: ${s}`);
const targets = asked.length ? asked : Object.keys(pages).filter((s) => !fs.existsSync(path.join(OUT, `${s}.jpg`)));

const html = (title) => {
  // 「？」までを大きく、残りを小さく見せる（「？」がなければ全部を大きく）
  const [, main, rest] = title.match(/^(.+?？)(.*)$/) ?? [, title, ''];
  const phrases = [...new Intl.Segmenter('ja', { granularity: 'word' }).segment(main)].map((x) => esc(x.segment)).join('<wbr>').replace(/<wbr>(?=[？、。」）])/g, '');
  return `<!doctype html><html lang="ja"><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@700;900&display=block">
<style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#111;color:#fff;font-family:"Noto Sans JP";display:flex;flex-direction:column}
.tora{height:28px;background:repeating-linear-gradient(-45deg,#f2c200 0 24px,#111 24px 48px)}
main{flex:1;display:flex;flex-direction:column;justify-content:center;gap:26px;padding:0 72px}
h1{font-size:${main.length > 24 ? 68 : 80}px;font-weight:900;line-height:1.35;word-break:keep-all;overflow-wrap:anywhere;text-wrap:balance}
p{font-size:34px;font-weight:700;line-height:1.5;color:#f3e3a6}
footer{background:#c8161d;padding:18px 72px;font-size:34px;font-weight:900}
</style>
<div class="tora"></div><main><h1>${phrases}</h1>${rest ? `<p>${esc(rest)}</p>` : ''}</main><footer>一人親方の安全教育ナビ</footer></html>`;
};

fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const s of targets) {
    await page.setContent(html(pages[s]), { waitUntil: 'networkidle' });
    // フォントが読めないまま別の書体で保存しない
    const loaded = await page.evaluate(async () => { await document.fonts.ready; return [...document.fonts].some((f) => f.status === 'loaded'); });
    if (!loaded) throw new Error('Noto Sans JP を読み込めませんでした（画像は作っていません）');
    await page.screenshot({ path: path.join(OUT, `${s}.jpg`), type: 'jpeg', quality: 85 });
    console.log('作成:', `public/og/${s}.jpg`);
  }
} finally {
  await browser.close();
}
if (!targets.length) console.log('新しく作る画像はありません');
