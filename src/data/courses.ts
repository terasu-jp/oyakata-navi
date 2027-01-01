// 講習データ。時間は規程上の標準時間（目安）。経験・資格で科目の省略あり。
// 根拠: 労働安全衛生規則36条（特別教育）、安衛法61条（就業制限＝技能講習・免許）、
//       基発0526第1号（令和8年5月26日、個人事業者等への特別教育の義務付け）

export type CourseType = '特別教育' | '技能講習';

export interface Course {
  slug: string;
  name: string;
  short: string; // 一覧・検索用の短い名前
  type: CourseType;
  basis: string;
  hours?: string;
  days?: string; // 会場で実技まで受けたときの日数の目安（講習機関の公表例。出典は /kiji/tokubetsu-kyouiku-jikan-ichiran/）
  who: string; // 必要になる作業
  examples: string[]; // 現場での具体例
  boundary?: string; // 上位資格との境目
  // 費用の目安（講習機関の公表例。出典のある記事か案内へのリンクを必ず付ける。根拠のない金額は書かない）
  fee?: { text: string; href: string; linkLabel: string };
  // 建災防の日程が少ない講習で案内する、ほかの受講先（公式案内で確認したものだけ。日付は書かず、最新は先方のページで見てもらう）
  others?: { name: string; text: string; href: string }[];
  upgradeSlug?: string; // 上位の技能講習
  online: '学科のみ可の場合あり' | '可の場合あり' | '不可'; // 特別教育の実技は対面のみ（基安計発0902第1号）
  trades: string[]; // 関係が深い業種slug
  faq: { q: string; a: string }[];
}

export const courses: Course[] = [
  {
    slug: 'full-harness',
    name: 'フルハーネス型墜落制止用器具 特別教育',
    short: 'フルハーネス特別教育',
    type: '特別教育',
    basis: '労働安全衛生規則 第36条第41号',
    hours: '学科4.5時間＋実技1.5時間（計6時間）',
    days: '1日',
    fee: { text: 'テキスト代込み 約1万〜1.3万円（労働基準協会の公表例。職業訓練校は千円台の例も）', href: '/kiji/full-harness-hiyou/', linkLabel: '費用の内訳と安く受けるコツ' },
    who: '高さ2m以上で作業床を設けることが難しい場所で、フルハーネス型を使って作業する人',
    examples: ['鉄骨の建方', '足場のない屋根・外壁での作業', '開口部まわりの作業'],
    online: '学科のみ可の場合あり',
    trades: ['tobi', 'daiku', 'yane', 'tosou', 'kaitai', 'setsubi', 'denki'],
    faq: [
      { q: '胴ベルト型しか使わない場合も必要ですか？', a: 'この特別教育はフルハーネス型を使う作業が対象です。ただし高さ6.75mを超える場所ではフルハーネス型の使用が原則になるため、多くの現場で実質的に必要になります。' },
      { q: '以前、会社員時代に受けた場合は？', a: '労働者として受講済みであれば、改めて受け直す必要がない（省略できる）扱いです。修了証を手元に残しておきましょう。' },
    ],
  },
  {
    slug: 'ashiba',
    name: '足場の組立て等 特別教育',
    short: '足場特別教育',
    type: '特別教育',
    basis: '労働安全衛生規則 第36条第39号',
    hours: '学科6時間',
    days: '1日',
    fee: { text: 'テキスト代込み 約1万〜1.5万円（会員でない人の公表例。会員は約8,100円からの例も）', href: '/kiji/ashiba-tokubetsu-hiyou-jikan/', linkLabel: '8つの講習機関の受講料と1日の流れ' },
    who: '足場の組立て・解体・変更の作業をする人（地上での補助作業を除く）',
    examples: ['くさび緊結式足場の組立て', '一側足場の盛り替え', '解体工事前の足場設置'],
    boundary: '高さ5m以上の足場の組立て等では「足場の組立て等作業主任者技能講習」修了者の選任が必要です。',
    upgradeSlug: 'ashiba-shunin',
    online: '可の場合あり',
    trades: ['tobi', 'daiku', 'tosou', 'kaitai', 'yane'],
    faq: [
      { q: '足場に乗って作業するだけでも必要ですか？', a: '対象は足場の組立て・解体・変更です。組み上がった足場の上で塗装などをするだけなら、この特別教育の対象ではありません。' },
      { q: '足場の作業主任者やとび技能士を持っていても必要ですか？', a: '足場の組立て等作業主任者技能講習の修了者と、とび1級・2級の技能検定合格者は、科目の全部を省略できるとされています（秋田労働局の案内）。修了証や合格証は現場で見せられるようにしておきましょう。' },
      { q: '何日かかりますか？実技はありますか？', a: '学科6時間だけで、実技の科目はありません。公表例では朝から夕方までの1日で終わります。' },
    ],
  },
  {
    slug: 'teiatsu',
    name: '低圧電気取扱業務 特別教育',
    short: '低圧電気特別教育',
    type: '特別教育',
    basis: '労働安全衛生規則 第36条第4号',
    hours: '学科7時間＋実技7時間（開閉器の操作のみは実技1時間）',
    days: '2日',
    fee: { text: '2日コース 約1.9万〜3.1万円（会員でない人の公表例。開閉器の操作だけの1日コースは約1.1万〜1.3万円の例）', href: '/kiji/teiatsu-denki-hiyou/', linkLabel: '8つの講習機関の受講料と空きの状況' },
    others: [
      { name: '安全衛生マネジメント協会', text: '埼玉・千葉・東京・神奈川・愛知・大阪・福岡', href: 'https://www.aemk.or.jp/kyoiku/shubetsu_teiatsujitugi.html' },
      { name: '日本産業技能教習協会', text: '東京・埼玉', href: 'https://kyousyu.org/kousyu/teiatsu/' },
      { name: 'ダイキン工業 研修部', text: '大阪・つくば・名古屋・福岡・東北・札幌・さいたまの研修所', href: 'https://www.daikin-training.com/shikaku/144.html' },
      { name: '神戸東労働基準協会', text: '兵庫', href: 'https://kobehigashi.com/news/index.php?id=6516352546648&mode=detail' },
    ],
    who: '600V以下の充電電路の敷設・修理や、充電部分が露出した開閉器の操作をする人',
    examples: ['分電盤まわりの作業', '仮設電源の接続', '照明・コンセントの改修'],
    online: '学科のみ可の場合あり',
    trades: ['denki', 'setsubi', 'naisou'],
    faq: [
      { q: '電気工事士の資格があれば不要ですか？', a: '電気工事士の免状だけで省略できるという決まりは、確認した厚労省の通達と資料には見当たりません。東京労働基準協会連合会なども、電気工事士の資格がある人も受講が必要と案内しています。会社員時代や職業訓練校で同じ特別教育を受けていれば、科目の全部または一部を省略できるとされています。' },
      { q: '1日で終わるコースと2日のコースは何が違いますか？', a: '実技の時間です。開閉器の操作だけをする人は実技1時間、電路の敷設や修理もする人は実技7時間です。配線工事をする人は2日コースを選んでください。' },
    ],
  },
  {
    slug: 'kousho-sagyousha',
    name: '高所作業車運転 特別教育（作業床の高さ10m未満）',
    short: '高所作業車特別教育',
    type: '特別教育',
    basis: '労働安全衛生規則 第36条第10号の5',
    hours: '学科6時間＋実技3時間',
    days: '1日',
    who: '作業床の高さが10m未満の高所作業車を運転する人',
    examples: ['バケット車での電気・設備工事', '天井の高い倉庫での内装工事'],
    boundary: '作業床の高さ10m以上は「高所作業車運転技能講習」が必要です（以前から一人親方本人にも必要）。',
    upgradeSlug: 'kousho-ginou',
    online: '学科のみ可の場合あり',
    trades: ['denki', 'setsubi', 'naisou', 'tosou'],
    faq: [],
  },
  {
    slug: 'shogata-kenki',
    name: '小型車両系建設機械（整地・運搬・積込み用及び掘削用）特別教育（機体重量3t未満）',
    short: '小型車両系建設機械特別教育',
    type: '特別教育',
    basis: '労働安全衛生規則 第36条第9号',
    hours: '学科7時間＋実技6時間',
    days: '2日',
    who: '機体重量3t未満のミニユンボ・ミニショベル等を運転する人',
    examples: ['外構工事の掘削', '設備配管の溝掘り', '解体現場の積込み'],
    boundary: '機体重量3t以上は「車両系建設機械（整地・運搬・積込み用及び掘削用）運転技能講習」が必要です。',
    upgradeSlug: 'kenki-ginou',
    online: '学科のみ可の場合あり',
    trades: ['setsubi', 'kaitai', 'gaikou'],
    faq: [],
  },
  {
    slug: 'tamakake',
    name: '玉掛け 特別教育（つり上げ荷重1t未満）',
    short: '玉掛け特別教育',
    type: '特別教育',
    basis: '労働安全衛生規則 第36条第19号',
    hours: '学科5時間＋実技4時間',
    days: '2日',
    who: 'つり上げ荷重1t未満のクレーン等で、荷を掛け外しする人',
    examples: ['ユニック車での資材の吊り込み補助', '小型クレーンでの荷下ろし'],
    boundary: 'つり上げ荷重1t以上は「玉掛け技能講習」が必要です。',
    upgradeSlug: 'tamakake-ginou',
    online: '学科のみ可の場合あり',
    trades: ['tobi', 'daiku', 'setsubi', 'yane', 'gaikou'],
    faq: [],
  },
  {
    slug: 'kogata-crane',
    name: '小型移動式クレーン運転 特別教育（つり上げ荷重1t未満）',
    short: '移動式クレーン特別教育',
    type: '特別教育',
    basis: '労働安全衛生規則 第36条第16号',
    hours: '学科9時間＋実技4時間',
    days: '2日',
    who: 'つり上げ荷重1t未満の移動式クレーンを運転する人',
    examples: ['小型の積載形クレーンでの資材の上げ下ろし'],
    boundary: '1t以上5t未満は「小型移動式クレーン運転技能講習」、5t以上は免許が必要です。',
    upgradeSlug: 'crane-ginou',
    online: '学科のみ可の場合あり',
    trades: ['tobi', 'setsubi', 'gaikou'],
    faq: [],
  },
  {
    slug: 'kensaku',
    name: '自由研削用といしの取替え等 特別教育',
    short: '研削といし特別教育',
    type: '特別教育',
    basis: '労働安全衛生規則 第36条第1号',
    hours: '学科4時間＋実技2時間',
    days: '1日',
    who: 'ディスクグラインダー等の砥石の取替え・試運転をする人',
    examples: ['グラインダーでの鉄筋・金物の切断', 'サンダーの砥石交換'],
    online: '学科のみ可の場合あり',
    trades: ['setsubi', 'tobi', 'naisou', 'kaitai', 'daiku', 'denki'],
    faq: [
      { q: '砥石を替えない人も必要ですか？', a: '対象は砥石の取替えと取替え時の試運転です。ただし現場では誰が交換するか決まっていないことが多く、グラインダーを使う人は受講しておくのが無難です。' },
    ],
  },
  {
    slug: 'arc',
    name: 'アーク溶接等 特別教育',
    short: 'アーク溶接特別教育',
    type: '特別教育',
    basis: '労働安全衛生規則 第36条第3号',
    hours: '学科11時間＋実技10時間',
    days: '3日',
    who: 'アーク溶接機を使って金属の溶接・溶断をする人',
    examples: ['鉄骨・金物の溶接', '配管の溶接', '解体時の溶断'],
    online: '学科のみ可の場合あり',
    trades: ['tobi', 'setsubi', 'kaitai'],
    faq: [],
  },
  {
    slug: 'sekimen',
    name: '石綿使用建築物等解体等業務 特別教育',
    short: '石綿特別教育',
    type: '特別教育',
    basis: '労働安全衛生規則 第36条第37号／石綿障害予防規則',
    hours: '学科4.5時間',
    days: '1日',
    who: '石綿（アスベスト）を含む建材がある建物の解体・改修の作業をする人',
    examples: ['古い建物の内装解体', 'スレート屋根の撤去', '設備更新での天井ボード撤去'],
    online: '可の場合あり',
    trades: ['kaitai', 'naisou', 'yane', 'setsubi', 'denki', 'daiku'],
    faq: [],
  },
  {
    slug: 'rope',
    name: 'ロープ高所作業 特別教育',
    short: 'ロープ高所作業特別教育',
    type: '特別教育',
    basis: '労働安全衛生規則 第36条第40号',
    hours: '学科4時間＋実技3時間',
    days: '1日',
    who: '高さ2m以上でロープで体を保持して作業する人（ブランコ作業など）',
    examples: ['外壁の点検・補修', 'のり面での作業'],
    online: '学科のみ可の場合あり',
    trades: ['tosou', 'gaikou'],
    faq: [],
  },
  // ---- 技能講習（安衛法61条の就業制限。一人親方本人にも以前から必要） ----
  {
    slug: 'kenki-ginou',
    name: '車両系建設機械（整地・運搬・積込み用及び掘削用）運転技能講習',
    short: '車両系建設機械技能講習',
    type: '技能講習',
    basis: '労働安全衛生法 第61条（就業制限）',
    who: '機体重量3t以上のバックホウ等を運転する人',
    examples: ['バックホウでの掘削', 'ブルドーザーでの整地'],
    online: '不可',
    trades: ['gaikou', 'kaitai', 'setsubi'],
    faq: [],
  },
  {
    slug: 'tamakake-ginou',
    name: '玉掛け技能講習',
    short: '玉掛け技能講習',
    type: '技能講習',
    basis: '労働安全衛生法 第61条（就業制限）',
    who: 'つり上げ荷重1t以上のクレーン等で玉掛けをする人',
    examples: ['移動式クレーンでの鉄骨・資材の吊り込み'],
    online: '不可',
    trades: ['tobi', 'daiku', 'setsubi'],
    faq: [],
  },
  {
    slug: 'crane-ginou',
    name: '小型移動式クレーン運転技能講習',
    short: '小型移動式クレーン技能講習',
    type: '技能講習',
    basis: '労働安全衛生法 第61条（就業制限）',
    who: 'つり上げ荷重1t以上5t未満の移動式クレーン（ユニック等）を運転する人',
    examples: ['積載形トラッククレーンでの資材搬入'],
    online: '不可',
    trades: ['tobi', 'setsubi', 'gaikou'],
    faq: [],
  },
  {
    slug: 'kousho-ginou',
    name: '高所作業車運転技能講習',
    short: '高所作業車技能講習',
    type: '技能講習',
    basis: '労働安全衛生法 第61条（就業制限）',
    who: '作業床の高さ10m以上の高所作業車を運転する人',
    examples: ['大型バケット車での電気工事'],
    online: '不可',
    trades: ['denki', 'setsubi'],
    faq: [],
  },
  {
    slug: 'ashiba-shunin',
    name: '足場の組立て等作業主任者技能講習',
    short: '足場作業主任者技能講習',
    type: '技能講習',
    basis: '労働安全衛生法 第14条（作業主任者）',
    who: '高さ5m以上の足場の組立て等で、作業主任者として指揮する人',
    examples: ['足場班の職長'],
    online: '不可',
    trades: ['tobi'],
    faq: [],
  },
];

export const bySlug = Object.fromEntries(courses.map((c) => [c.slug, c]));
export const specialCourses = courses.filter((c) => c.type === '特別教育');
// hours の文字列から学科・実技の時間を取り出す（かっこ内の短縮時間は使わない）
export const hoursOf = (c: Course) => {
  const pick = (k: string) => Number(c.hours?.match(new RegExp(`${k}([\\d.]+)時間`))?.[1] ?? 0);
  const gakka = pick('学科'), jitsugi = pick('実技');
  return { gakka, jitsugi, total: gakka + jitsugi };
};
export const skillCourses = courses.filter((c) => c.type === '技能講習');
