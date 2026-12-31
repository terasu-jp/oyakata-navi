// 建災防の支部ごとの申込方法。各支部の公式案内で確認できた支部だけ載せる（確認日 MOUSHIKOMI_CHECKED）。
// 使う場所: 都道府県ページ（/area/<pref>/）。記事 kensaibou-moushikomi の表と中身をそろえること。
export const MOUSHIKOMI_CHECKED = '2027-01-01';
export interface Moushikomi { first: string; open?: string; limit: string; cancel: string; url: string }
export const moushikomi: Record<string, Moushikomi> = {
  hokkaido: { first: '申込書を郵送か窓口へ（電話・FAXの申込と予約はなし。届いた順）', limit: '受講料は講習日の1週間前まで', cancel: '原則は返金なし。病気や悪天候などで事前に連絡すれば返金か振替', url: 'https://www.kensaibou-hokkaido.jp/faq/' },
  miyagi: { first: '予約サイトで予約', open: '開催の約3か月前', limit: '予約メールから7日以内に申込書を郵送。受講料は請求書が来てから振込', cancel: '申込書の受付後は返金なし', url: 'https://kensaibou-miyagi.jp/seminar/' },
  tochigi: { first: '電話で予約（支部受付の講習）', open: '日程表に書かれた受付開始日', limit: '申込書は講習初日の10日前に必着', cancel: '欠席・遅刻は返金も日程変更もなし', url: 'https://www.kensaibou-tochigi.jp/download.html' },
  saitama: { first: '申込書を郵送か窓口へ', limit: '講習日の14日前までに手続き完了', cancel: '原則は返金なし', url: 'https://kensaibou-s.com/pages/72/' },
  tokyo: { first: '申込書をFAXか窓口へ', limit: 'FAXは10日前まで・窓口は前日まで。FAXなら7日以内に振込', cancel: '返金も日程変更もなし', url: 'https://www.kensaibou-t.com/seminar-flow/' },
  toyama: { first: '支部サイトで予約（電話・FAX・窓口の予約はなし）', open: '3か月ごと。4〜6月の講習は3月1日10時から', limit: '予約メールから7日以内に分会の窓口で手続き', cancel: '申込の案内に記載なし。支部に確認', url: 'https://kensaibou-toyama.org/about_course/entry/' },
  osaka: { first: 'WEBで仮予約', open: '講習初日の2か月前の午前9時', limit: '仮予約から14日以内に申込書と受講料', cancel: '返金も日程変更もなし（受ける人の変更だけ可）', url: 'https://www.kensaibo-osaka.jp/contact/%EF%BC%9C%E8%AC%9B%E7%BF%92%E4%BC%9A%EF%BC%9E%E3%82%88%E3%81%8F%E3%81%82%E3%82%8B%E3%81%94%E8%B3%AA%E5%95%8F/' },
  okayama: { first: '受講料を振り込んで、申込書と控えを郵送', limit: '振込から1週間以内に郵送', cancel: '取消は5営業日前までに連絡し、返金申請書をFAX', url: 'https://www.kensaibou-okayama.jp/training/' },
  yamaguchi: { first: '最寄りの分会へ電話（山口市は県支部へ）', open: '講習の2か月前の月の、最初の営業日', limit: '定員になりしだい締切', cancel: '5営業日前までは返金あり。4営業日前からはなし', url: 'https://y-kensaibou.jp/course/' },
  fukuoka: { first: '支部の講習はWEBで仮予約（FAXで受ける分会もある）', limit: '申込書を郵送し、受講料を振込', cancel: '当日のキャンセルは返金なし。日程変更は年度内1回', url: 'https://www.kensaiboufukuoka.org/files/libs/5791/202607061330015758.pdf' },
};
