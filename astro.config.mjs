import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import { site, base } from './scripts/site.mjs';

import { rehypeArticleImages } from './scripts/rehype-article-images.mjs';
import { pagefindDevPlugin } from './scripts/pagefind-dev.mjs';
export default defineConfig({
  site, base,
  output: 'static',
  outDir: './dist',
  devToolbar: { enabled: false },
  // Markdown images kept beside their articles are processed by Astro's image
  // service. The constrained layout emits intrinsic dimensions and responsive
  // srcsets so figures do not shift while loading or waste bandwidth on small
  // screens.
  image: {
    layout: 'constrained',
    responsiveStyles: true,
  },

  markdown: {
    processor: unified({
      rehypePlugins: [rehypeArticleImages],
    }),
  },

  vite: {
    plugins: [pagefindDevPlugin()],
  },
});
