import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://workstatement.com',
  output: 'static',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        const url = item.url;
        if (url === 'https://workstatement.com/' || url === 'https://workstatement.com') {
          item.changefreq = 'weekly';
          item.priority = 1.0;
        } else if (
          /\/(templates|guides|pathways|dids|engineering|wbs-881f|clauses|rosetta|taxonomy)\/?$/.test(url)
        ) {
          item.changefreq = 'weekly';
          item.priority = 0.9;
        } else if (/\/(templates|guides)\//.test(url)) {
          item.changefreq = 'monthly';
          item.priority = 0.85;
        } else if (/\/(privacy|terms|disclaimer)\/?$/.test(url)) {
          item.changefreq = 'yearly';
          item.priority = 0.3;
        } else {
          item.changefreq = 'monthly';
          item.priority = 0.7;
        }
        item.lastmod = new Date().toISOString();
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
