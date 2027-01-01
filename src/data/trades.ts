export interface Trade {
  slug: string;
  name: string;
  lead: string;
}

export const trades: Trade[] = [
  { slug: 'daiku', name: '大工', lead: '建方や屋根まわりで高所に上がる大工さんは、フルハーネスと足場の特別教育がまず候補です。' },
  { slug: 'tobi', name: '鳶・足場', lead: '足場の組立て・解体をする鳶さんは、足場特別教育とフルハーネス特別教育の両方が必要になるのが一般的です。' },
  { slug: 'naisou', name: '内装', lead: '内装の一人親方は、高所作業車やグラインダー、改修時の石綿が論点になります。' },
  { slug: 'denki', name: '電気工事', lead: '電気工事の一人親方は、低圧電気取扱業務の特別教育が中心です。電気工事士の免状とは別に考えます。高所作業車を使うならその講習も必要です。' },
  { slug: 'setsubi', name: '設備・配管', lead: '設備・配管の一人親方は、グラインダー、溶接、ミニユンボ、玉掛けなど、使う機械ごとに講習が分かれます。' },
  { slug: 'tosou', name: '塗装・防水', lead: '塗装・防水の一人親方は、足場のない場所での高所作業（フルハーネス）やロープ高所作業が論点です。' },
  { slug: 'yane', name: '屋根・板金', lead: '屋根・板金の一人親方は、フルハーネスと、古い屋根材の撤去時の石綿特別教育が要注意です。' },
  { slug: 'kaitai', name: '解体', lead: '解体の一人親方は、石綿、ミニユンボ、グラインダー、溶断など、受けるべき講習が多い業種です。' },
  { slug: 'gaikou', name: '外構・土木', lead: '外構・土木の一人親方は、ミニユンボ（3t未満なら特別教育、3t以上なら技能講習）が中心です。' },
];

export const tradeBySlug = Object.fromEntries(trades.map((t) => [t.slug, t]));
