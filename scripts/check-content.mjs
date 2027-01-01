// 記事の品質チェック。astro build のあとに実行する（dist/ のリンク切れも見る）。
// 1つでも NG があれば exit 1 で公開を止める。
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const KIJI = path.join(ROOT, 'src/content/kiji');
const DIST = path.join(ROOT, 'dist');
const errors = [];
const warns = [];
const err = (f, m) => errors.push(`${f}: ${m}`);

const PRIMARY = [/\.go\.jp$/, /\.lg\.jp$/, /(^|\.)e-gov\.go\.jp$/, /(^|\.)kensaibou\.or\.jp$/, /(^|\.)jisha\.or\.jp$/, /(^|\.)jaish\.gr\.jp$/];
const STRICT_CLUSTERS = new Set(['seido', 'kyouiku', 'motouke']); // 法令が絡むので一次情報2つ以上
const MIN_CHARS = 1000; // 図解の中の文字も含む。読むのが苦手な読者向けに、文字数より図解で厚くする
const MIN_ZUKAI = 2; // 図解パーツ（Flow/Steps/MaruBatsu/Check/Point/Cta 等）の最低数
const MAX_PARA = 120; // 1段落（1行）の最大文字数
const MIN_LINKS = 3;
const BANNED = ['いかがでしたか', 'いかがでしょうか', '〇〇', 'XX', 'TODO', 'lorem', 'として知られています'];

const pageExists = (href) => {
  const p = href.split('#')[0].split('?')[0];
  if (!p.startsWith('/')) return true;
  const f = path.join(DIST, p, p.endsWith('/') ? 'index.html' : '');
  return fs.existsSync(f) || fs.existsSync(path.join(DIST, p + '.html')) || fs.existsSync(path.join(DIST, p, 'index.html'));
};

// ---- 記事ごとのチェック ----
const files = fs.existsSync(KIJI) ? fs.readdirSync(KIJI).filter((f) => /\.mdx?$/.test(f)) : [];
const keywords = new Map();
const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
for (const f of files) {
  const raw = fs.readFileSync(path.join(KIJI, f), 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) { err(f, 'frontmatter がありません'); continue; }
  const fm = yaml.load(m[1]);
  const body = m[2];
  if (fm.draft) continue;
  if (!/^[a-z0-9-]+\.mdx$/.test(f)) err(f, '記事は .mdx で書く（図解パーツを使うため）');
  if (!/^[a-z0-9-]+\.mdx?$/.test(f)) err(f, 'ファイル名は半角英小文字・数字・ハイフンのみ');

  if (!fs.existsSync(path.join(ROOT, 'public/og', f.replace(/\.mdx?$/, '.jpg')))) warns.push(`${f}: 共有画像がありません（node scripts/og.mjs で作る）`);

  const kw = String(fm.keyword ?? '').trim();
  if (!kw) err(f, 'keyword がありません');
  else if (keywords.has(kw)) err(f, `keyword「${kw}」が ${keywords.get(kw)} と重複（共食い）`);
  else keywords.set(kw, f);

  const text = body.replace(/```[\s\S]*?```/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[#>*|`\-\s]/g, '');
  if (text.length < MIN_CHARS) err(f, `本文が短すぎます（${text.length}字 < ${MIN_CHARS}字）`);

  const zukai = (body.match(/<(Flow|Steps|MaruBatsu|Check|Point|Cta|Ketsuron)\b/g) ?? []).filter((t) => !/Cta/.test(t));
  if (zukai.length < MIN_ZUKAI) err(f, `図解パーツが少ない（${zukai.length}個 < ${MIN_ZUKAI}個。Cta は数えない）`);
  if (!Array.isArray(fm.summary) || fm.summary.length < 2) err(f, 'summary（結論カード）が2行以上必要');
  for (const line of body.split('\n')) {
    const t = line.trim();
    if (!t || /^[<{#|!\-]/.test(t) || /^\d+\./.test(t) || /^[a-z]+[:=]/.test(t) || /^['"\]\)}]/.test(t)) continue;
    const plain = t.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\*\*/g, '');
    if (plain.length > MAX_PARA) err(f, `段落が長すぎます（${plain.length}字 > ${MAX_PARA}字）: ${plain.slice(0, 20)}…`);
  }

  const links = [...body.matchAll(/\]\((\/[^)\s]*)\)/g)].map((x) => x[1]);
  if (new Set(links).size < MIN_LINKS) err(f, `内部リンクが少ない（${new Set(links).size}本 < ${MIN_LINKS}本）`);
  if (!links.some((l) => l.startsWith('/shindan/') || l.startsWith('/kyouiku/') || l.startsWith('/nittei/') || l.startsWith('/area/')))
    err(f, '診断・講習・日程・地域のどれかへのリンクが必要');

  const srcs = fm.sources ?? [];
  const primary = srcs.filter((s) => { try { const h = new URL(s.url).hostname; return PRIMARY.some((r) => r.test(h)); } catch { return false; } });
  const need = STRICT_CLUSTERS.has(fm.cluster) ? 2 : 1;
  if (primary.length < need) err(f, `一次情報（go.jp・e-Gov・建災防など）の出典が ${primary.length} 件（${need}件以上必要）`);

  if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(body)) err(f, '絵文字は使わない（幼稚に見える）。アイコンは漢字一文字で');
  for (const b of BANNED) if (body.includes(b)) err(f, `使わない表現・仮置きが残っています:「${b}」`);
  if (/https?:\/\/(?!oyakata\.terasu\.jpn\.com)[^\s)]+/.test(body) && fm.ad !== true && /a8\.net|afi-b|accesstrade|moshimo|amzn|amazon\.co\.jp|valuecommerce|afl\./.test(body))
    err(f, '広告リンクがあるのに ad: true がありません');
  for (const [tag] of body.matchAll(/<a\b[^>]*(?:a8\.net|afi-b|accesstrade|moshimo|amzn|amazon\.co\.jp|valuecommerce|afl\.)[^>]*>/g))
    if (!/rel=["'][^"']*sponsored/.test(tag)) err(f, '広告リンクに rel="sponsored" がありません');
  if (/\]\(https?:[^)]*(?:a8\.net|afi-b|accesstrade|moshimo|amzn|amazon\.co\.jp|valuecommerce|afl\.)/.test(body)) err(f, '広告リンクは Markdown ではなく <a rel="sponsored"> で書く');

  const pub = new Date(fm.published).toISOString().slice(0, 10);
  const upd = new Date(fm.updated).toISOString().slice(0, 10);
  if (upd < pub) err(f, 'updated が published より前');
  if (pub > today) err(f, `published が未来日（${pub}）`);
  if (!/^#{2}\s/m.test(body)) err(f, '見出し（##）がありません');
  if (/^#\s/m.test(body)) err(f, '本文に h1（#）は使わない（タイトルが h1 になる）');

  for (const l of links) if (fs.existsSync(DIST) && !pageExists(l)) err(f, `リンク切れ: ${l}`);
}

// ---- サイト全体のリンク切れ ----
if (fs.existsSync(DIST)) {
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []));
  const broken = new Map();
  for (const h of walk(DIST)) {
    const html = fs.readFileSync(h, 'utf8');
    // 表の閉じ位置が崩れて、見出しや図が表の中に入っていないか（スマホで画面からはみ出す原因）
    for (const [tbl] of html.matchAll(/<table[\s\S]*?<\/table>/g)) if (/<(section|h[1-6]|table)\b/.test(tbl.slice(6))) { err(path.relative(DIST, h), '表の中に見出しや図が入り込んでいます（</table> の位置が崩れている）'); break; }
    // 太字の記号 ** が変換されずに残っていないか（** の直前直後が「」などのとき起きる）
    if (/\*\*/.test(html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ''))) err(path.relative(DIST, h), '太字の記号 ** がそのまま表示されています');
    for (const [, href] of html.matchAll(/href="(\/[^"#?]*)/g)) if (!href.includes("${") && !pageExists(href)) broken.set(href, path.relative(DIST, h));
  }
  for (const [href, from] of broken) err(from, `リンク切れ: ${href}`);
} else warns.push('dist/ がないのでリンク切れは未確認（先に astro build）');

for (const w of warns) console.warn('注意:', w);
if (errors.length) {
  console.error(`品質チェック NG（${errors.length}件）`);
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}
console.log(`品質チェック OK（記事 ${files.length} 本）`);
