// 講習日程。src/data/raw/kensaibou-schedules.txt を読み込む（scripts/fetch-kensaibou.mjs で毎日更新）。
// 形式: course|start|end|month(日付未定のとき)|都道府県名|備考
import raw from './raw/kensaibou-schedules.txt?raw';
import branches from './raw/kensaibou-branches.json';
import { prefByName } from './providers';

export const KENSAIBOU_PAGES: Record<string, string> = {
  'ashiba-shunin': 'branch001.html', 'kousho-ginou': 'branch002.html', 'tamakake-ginou': 'branch004.html', 'kenki-ginou': 'branch005.html',
  'crane-ginou': 'branch007.html', 'full-harness': 'branch020.html', ashiba: 'branch021.html', rope: 'branch022.html', 'shogata-kenki': 'branch023.html',
  kensaku: 'branch025.html', teiatsu: 'branch026.html', sekimen: 'branch031.html', 'kousho-sagyousha': 'branch033.html', arc: 'branch034.html',
};
export const kensaibouUrl = (course: string) => `https://www.kensaibou.or.jp/seminar/${KENSAIBOU_PAGES[course] ?? 'index.html'}`;

export interface Schedule {
  course: string;
  pref: string; // prefecture slug
  prefName: string;
  start?: string;
  end?: string;
  month?: string; // 日付未定で月だけ決まっているとき YYYY-MM
  note: string;
  provider: string;
  tel?: string;
  branchUrl?: string;
  source: string;
}

const B = branches as unknown as Record<string, [string, string]>;
const fetchedLine = raw.split('\n').find((l) => l.includes('取得日'));
export const SCHEDULE_FETCHED = fetchedLine?.match(/(\d{4}-\d{2}-\d{2})/)?.[1] ?? '';

export const schedules: Schedule[] = raw
  .split('\n')
  .filter((l) => l.trim() && !l.startsWith('#'))
  .map((l) => {
    const [course, start, end, month, prefName, note = ''] = l.split('|');
    const p = prefByName[prefName];
    const b = B[prefName];
    return {
      course, pref: p?.slug ?? '', prefName, start: start || undefined, end: end || undefined, month: month || undefined, note,
      provider: `建災防 ${prefName}支部`, tel: b?.[0] || undefined, branchUrl: b?.[1] || undefined, source: kensaibouUrl(course),
    };
  })
  .filter((s) => s.pref);

const todayJst = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
export const sortKey = (s: Schedule) => s.start ?? `${s.month}-99`;
export const monthOf = (s: Schedule) => (s.start ?? s.month ?? '').slice(0, 7);
export const upcoming = () => {
  const t = todayJst();
  return schedules.filter((s) => (s.end ?? s.start ?? `${s.month}-31`) >= t).sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
};

const W = ['日', '月', '火', '水', '木', '金', '土'];
const fmt = (d: string) => `${+d.slice(5, 7)}/${+d.slice(8, 10)}（${W[new Date(d + 'T12:00:00Z').getUTCDay()]}）`;
export const dateLabel = (s: Schedule) => {
  if (!s.start) return `${+s.month!.slice(5, 7)}月（日程未定）`;
  const y = s.start.slice(0, 4);
  return `${y}年${fmt(s.start)}${s.end && s.end !== s.start ? '〜' + fmt(s.end) : ''}`;
};
