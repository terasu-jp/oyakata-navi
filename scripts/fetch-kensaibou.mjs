// 建災防の公開講習日程（https://www.kensaibou.or.jp/seminar/）から、対象講習の日程を取得して
// src/data/raw/kensaibou-schedules.txt と kensaibou-branches.json を更新する。
// GitHub Actions から1日1回だけ実行する。取得に失敗したらファイルは変更しない（前回のデータで公開を続ける）。
import { readFileSync, writeFileSync } from 'node:fs';

const BASE = 'https://www.kensaibou.or.jp/api/v1/api/';
const MAP = [
  [/^フルハーネス型安全帯使用作業特別教育$/, 'full-harness'],
  [/^足場の組立て等の業務特別教育/, 'ashiba'],
  [/^ロープ高所作業に係る業務特別教育$/, 'rope'],
  [/^車両系建設機械（整地運搬積込み用及び掘削用）の運転業務特別教育$/, 'shogata-kenki'],
  [/^自由研削用といしの取替え等の業務特別教育$/, 'kensaku'],
  [/^低圧電気取扱い業務特別教育$/, 'teiatsu'],
  [/^石綿取扱い作業特別教育$/, 'sekimen'],
  [/^高所作業車の運転の業務特別教育$/, 'kousho-sagyousha'],
  [/^アーク溶接取扱い業務特別教育$/, 'arc'],
  [/^足場の組立て等作業主任者技能講習$/, 'ashiba-shunin'],
  [/^高所作業車運転技能講習$/, 'kousho-ginou'],
  [/^玉掛け技能講習$/, 'tamakake-ginou'],
  [/^車両系建設機械（整地運搬積込み用及び掘削用）運転技能講習$/, 'kenki-ginou'],
  [/^小型移動式クレーン運転技能講習$/, 'crane-ginou'],
];
const UA = { 'User-Agent': 'oyakata-navi schedule fetcher (once a day)' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// 日程が1件もない講習は 404 を返すので「0件」として扱う
const get = async (path, { emptyOn404 = false } = {}) => {
  const r = await fetch(BASE + path, { headers: UA });
  if (emptyOn404 && r.status === 404) return [];
  if (!r.ok) throw new Error(`${r.status} ${path}`);
  return r.json();
};
const clean = (s) => String(s ?? '').replace(/[|\r\n]+/g, ' ').trim();
const d10 = (v) => (v ? String(v).slice(0, 10) : '');

const jst = new Date(Date.now() + 9 * 3600e3);
const today = jst.toISOString().slice(0, 10);
const month = today.slice(0, 7);

const list = (await get('Workshop/list')).flat().filter((w) => !w.IsDeleted);
const targets = [];
for (const w of list) for (const [re, slug] of MAP) if (re.test(w.WorkshopName)) targets.push({ id: w.WorkshopId, slug });
if (targets.length < 10) throw new Error(`講習の対応付けが少なすぎます（${targets.length}件）。講習名が変わった可能性があります。`);

const rows = [];
const branchesPath = new URL('../src/data/raw/kensaibou-branches.json', import.meta.url);
const branches = JSON.parse(readFileSync(branchesPath, 'utf8'));
for (const t of targets) {
  for (let page = 1; page <= 20; page++) {
    const r = await get(`Schedule/ByWorkshop/${t.id}/month/${month}/size/50/page/${page}`, { emptyOn404: true });
    if (!Array.isArray(r) || !r.length) break;
    for (const x of r) {
      const s = x.schedule; const b = (x.branch || [])[0];
      const pref = b?.Prefecture?.PrefectureName; if (!pref) continue;
      if (b.TEL || b.URL) branches[pref] = [clean(b.TEL), clean(b.URL)];
      const start = d10(s.StartDate); const end = d10(s.EndDate);
      const m = start ? '' : d10(s.ScheduledMonth).slice(0, 7);
      if ((end || start || `${m}-31`) < today) continue;
      rows.push([t.slug, start, end, m, pref, clean(s.Remarks)].join('|'));
    }
    if (r.length < 50) break;
    await sleep(500);
  }
  await sleep(500);
}
if (rows.length < 50) throw new Error(`取得件数が少なすぎます（${rows.length}件）。保存しません。`);

const head = `# 建設業労働災害防止協会（建災防）講習日程一覧より。取得日 ${today}。\n# course|start|end|month(日付未定)|pref|備考\n`;
writeFileSync(new URL('../src/data/raw/kensaibou-schedules.txt', import.meta.url), head + [...new Set(rows)].join('\n') + '\n');
branches._source = `建設業労働災害防止協会 講習日程一覧（https://www.kensaibou.or.jp/seminar/index.html）より。取得日 ${today}`;
writeFileSync(branchesPath, JSON.stringify(branches, null, 2) + '\n');
console.log(`日程 ${rows.length} 件を保存しました。`);
