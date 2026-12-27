import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Keep external links in Markdown consistent with the rest of the site.
function externalLinks() {
  const walk = (node) => {
    if (
      node.type === 'element' &&
      node.tagName === 'a' &&
      typeof node.properties?.href === 'string' &&
      /^https?:\/\//.test(node.properties.href)
    ) {
      node.properties.target = '_blank';
      node.properties.rel = 'noopener noreferrer';
    }
    if (Array.isArray(node.children)) node.children.forEach(walk);
  };
  return (tree) => walk(tree);
}

// Usuario/organización: https://<usuario>.github.io  (repo llamado <usuario>.github.io -> base '/').
// Repo normal (ej. "portfolio"): cambia base a '/portfolio'.
export default defineConfig({
  site: 'https://polodemanzana.github.io',
  base: '/',
  integrations: [
    sitemap({
      filter: (page) => !/\/404(?:\.html)?\/?$/.test(page),
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', es: 'es' },
      },
    }),
  ],
  markdown: {
    shikiConfig: { theme: 'github-dark-dimmed' },
    rehypePlugins: [externalLinks],
  },
});
