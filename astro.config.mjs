import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';
import { remarkImageAlign } from './src/plugins/remark-image-align.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://brewwithbrad.web.app',
  build: {
    inlineStylesheets: 'always',
  },
  vite: {
    css: {
      devSourcemap: true,
    },
  },
  markdown: {
    processor: unified({
      remarkPlugins: [remarkImageAlign],
    }),
  },
  integrations: [
    mdx(),
    icon({
      iconDir: 'src/assets/icons',
    }),
    sitemap({
      filter: page => !page.includes('/admin'),
    }),
  ],
});
