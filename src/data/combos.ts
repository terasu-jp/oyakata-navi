import { upcoming } from './schedules';
// 都道府県×講習のページは、日程が2件以上ある組み合わせだけ作る（中身の薄いページを増やさない）
export const MIN_COMBO = 2;
export const comboPaths = () => {
  const m = new Map<string, number>();
  for (const s of upcoming()) m.set(`${s.pref}|${s.course}`, (m.get(`${s.pref}|${s.course}`) ?? 0) + 1);
  return [...m].filter(([, n]) => n >= MIN_COMBO).map(([k]) => { const [pref, course] = k.split('|'); return { params: { pref, course } }; });
};
