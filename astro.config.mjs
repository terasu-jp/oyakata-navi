import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

// 本番ドメインが決まったら SITE_URL を設定してビルドする
export default defineConfig({
  site: process.env.SITE_URL || 'https://oyakata.terasu.jpn.com',
  trailingSlash: 'always',
  integrations: [sitemap(), mdx()],
});
