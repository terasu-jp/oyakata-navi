import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'kiji'>;

export async function allArticles(): Promise<Article[]> {
  const list = await getCollection('kiji', (a) => !a.data.draft);
  return list.sort((a, b) => b.data.updated.getTime() - a.data.updated.getTime());
}

// 関連度: 講習・業種の一致を重く、同じクラスターを軽く
export async function relatedArticles(opts: { cluster?: string; courses?: string[]; trades?: string[]; exclude?: string; limit?: number }): Promise<Article[]> {
  const { cluster, courses = [], trades = [], exclude, limit = 5 } = opts;
  const scored = (await allArticles())
    .filter((a) => a.id !== exclude)
    .map((a) => {
      let s = 0;
      s += a.data.courses.filter((c) => courses.includes(c)).length * 3;
      s += a.data.trades.filter((t) => trades.includes(t)).length * 2;
      if (cluster && a.data.cluster === cluster) s += 1;
      return { a, s };
    })
    .filter((x) => x.s > 0)
    .sort((x, y) => y.s - x.s || y.a.data.updated.getTime() - x.a.data.updated.getTime());
  return scored.slice(0, limit).map((x) => x.a);
}

export const fmtDate = (d: Date) => `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
