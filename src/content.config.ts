import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 解説記事。毎日の運用（content-plan/ROUTINE.md）で Claude が追加・更新する。
export const CLUSTERS = {
  seido: { name: '制度・義務化', pillar: '/seido/' },
  kyouiku: { name: '講習別の解説', pillar: '/kyouiku/' },
  area: { name: '地域の受講先', pillar: '/area/' },
  gyoushu: { name: '業種別', pillar: '/gyoushu/' },
  keiei: { name: '一人親方の経営', pillar: '/kiji/' },
  motouke: { name: '元請・発注者向け', pillar: '/kiji/' },
} as const;
export type ClusterKey = keyof typeof CLUSTERS;

const kiji = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/kiji' }),
  schema: z.object({
    title: z.string().min(10).max(60),
    description: z.string().min(50).max(160),
    keyword: z.string(), // 狙う検索語（記事どうしで重複させない）
    cluster: z.enum(['seido', 'kyouiku', 'area', 'gyoushu', 'keiei', 'motouke']),
    courses: z.array(z.string()).default([]), // 関係する講習slug
    trades: z.array(z.string()).default([]), // 関係する業種slug
    sources: z.array(z.object({ name: z.string(), url: z.string().url() })).min(2),
    summary: z.array(z.string().max(60)).min(2).max(4), // 記事冒頭の「結論」カード（1行ずつ短く）
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    ad: z.boolean().default(false), // 広告リンクを含む（広告表記を出す）
    draft: z.boolean().default(false),
  }),
});

export const collections = { kiji };
