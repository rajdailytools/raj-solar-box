import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';
import { getPublishedTools, TOOL_CATEGORIES } from './src/data/tools';
import { COUNTRIES } from './src/data/countries';

function buildSitemapXml(): string {
  const siteUrl = 'https://rajsolarbox.online';
  const today = new Date().toISOString().split('T')[0];
  const publishedTools = getPublishedTools();

  const urls: { loc: string; priority: string; changefreq: string }[] = [
    { loc: `${siteUrl}/`, priority: '1.0', changefreq: 'weekly' },
    { loc: `${siteUrl}/tools`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${siteUrl}/categories`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${siteUrl}/countries`, priority: '0.9', changefreq: 'weekly' },
  ];

  COUNTRIES.forEach((country) => {
    const hasTools = publishedTools.some((t) => t.countries.includes(country.code));
    if (hasTools) {
      urls.push({
        loc: `${siteUrl}/country/${country.slug}`,
        priority: '0.85',
        changefreq: 'weekly',
      });
    }
  });

  TOOL_CATEGORIES.forEach((cat) => {
    const hasTools = publishedTools.some(
      (t) => t.category === cat.id || (t.secondaryCategories?.includes(cat.id) ?? false)
    );
    if (hasTools) {
      urls.push({
        loc: `${siteUrl}/category/${cat.slug}`,
        priority: '0.8',
        changefreq: 'weekly',
      });
    }
  });

  publishedTools.forEach((tool) => {
    urls.push({
      loc: `${siteUrl}${tool.canonicalPath}`,
      priority: '0.85',
      changefreq: 'monthly',
    });
  });

  ['/about', '/contact', '/privacy-policy', '/terms-and-conditions', '/disclaimer'].forEach(
    (trustPath) => {
      urls.push({
        loc: `${siteUrl}${trustPath}`,
        priority: '0.5',
        changefreq: 'yearly',
      });
    }
  );

  const items = urls
    .map(
      (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</urlset>
`;
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." still resolve in production builds.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }

          const xml = buildSitemapXml();
          const publicSitemap = path.resolve(__dirname, 'public/sitemap.xml');
          const distSitemap = path.resolve(distDir, 'sitemap.xml');
          fs.writeFileSync(publicSitemap, xml, 'utf-8');
          if (fs.existsSync(distDir)) {
            fs.writeFileSync(distSitemap, xml, 'utf-8');
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
