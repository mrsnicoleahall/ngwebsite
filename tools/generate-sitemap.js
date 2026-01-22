#!/usr/bin/env node

/**
 * Sitemap Generator
 * Generates sitemap.xml for all pages including dynamic blog posts
 */

import fs from 'fs';
import path from 'path';
import { fetchGhostPosts, transformGhostPost } from './ghost-api.js';

const SITE_URL = 'https://nexgenworkplace.com';

// Static routes with their priorities and change frequencies
const STATIC_ROUTES = [
  { path: '/', priority: 1.0, changefreq: 'weekly' },
  { path: '/about', priority: 0.8, changefreq: 'monthly' },
  { path: '/solutions', priority: 0.9, changefreq: 'weekly' },
  { path: '/smb-solutions', priority: 0.8, changefreq: 'monthly' },
  { path: '/enterprise-solutions', priority: 0.8, changefreq: 'monthly' },
  { path: '/bpo-solutions', priority: 0.8, changefreq: 'monthly' },
  { path: '/ccaas-solutions', priority: 0.8, changefreq: 'monthly' },
  { path: '/pricing', priority: 0.9, changefreq: 'weekly' },
  { path: '/pricing/ccaas', priority: 0.8, changefreq: 'weekly' },
  { path: '/blog', priority: 0.9, changefreq: 'daily' },
  { path: '/blog/archive', priority: 0.6, changefreq: 'daily' },
  { path: '/resources', priority: 0.7, changefreq: 'weekly' },
  { path: '/contact', priority: 0.8, changefreq: 'monthly' },
  { path: '/use-cases', priority: 0.7, changefreq: 'monthly' },
  { path: '/faq', priority: 0.7, changefreq: 'monthly' },
  { path: '/get-started', priority: 0.9, changefreq: 'monthly' },
  { path: '/book-demo', priority: 0.9, changefreq: 'monthly' },
  { path: '/partners', priority: 0.7, changefreq: 'monthly' },
  { path: '/privacy-policy', priority: 0.3, changefreq: 'yearly' },
  { path: '/terms-of-service', priority: 0.3, changefreq: 'yearly' },
  { path: '/terms-of-use', priority: 0.3, changefreq: 'yearly' },
  { path: '/cookie-policy', priority: 0.3, changefreq: 'yearly' }
];

function formatDate(date) {
  if (!date) return new Date().toISOString().split('T')[0];
  return new Date(date).toISOString().split('T')[0];
}

function generateSitemapXml(urls) {
  const urlEntries = urls.map(url => `
  <url>
    <loc>${SITE_URL}${url.path}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urlEntries}
</urlset>`;
}

async function generateSitemap() {
  console.log('🗺️  Generating sitemap.xml...');

  const today = formatDate(new Date());

  // Add static routes
  const urls = STATIC_ROUTES.map(route => ({
    ...route,
    lastmod: today
  }));

  // Fetch and add blog posts
  try {
    const ghostPosts = await fetchGhostPosts();
    const posts = ghostPosts.map(transformGhostPost);

    for (const post of posts) {
      urls.push({
        path: `/blog/${post.slug}`,
        lastmod: formatDate(post.updatedAt || post.date),
        changefreq: 'weekly',
        priority: 0.7
      });

      // Add tag pages for unique tags
      for (const tag of post.tags) {
        const tagPath = `/blog/tag/${encodeURIComponent(tag.toLowerCase().replace(/\s+/g, '-'))}`;
        if (!urls.find(u => u.path === tagPath)) {
          urls.push({
            path: tagPath,
            lastmod: today,
            changefreq: 'weekly',
            priority: 0.5
          });
        }
      }
    }

    console.log(`✅ Added ${posts.length} blog posts to sitemap`);
  } catch (error) {
    console.error('⚠️  Could not fetch blog posts for sitemap:', error.message);
  }

  const sitemapXml = generateSitemapXml(urls);
  const outputPath = path.join(process.cwd(), 'public', 'sitemap.xml');

  fs.writeFileSync(outputPath, sitemapXml, 'utf8');
  console.log(`✅ Sitemap generated with ${urls.length} URLs: ${outputPath}`);

  return urls.length;
}

// CLI execution
const isMainModule = import.meta.url === `file://${process.argv[1]}`;

if (isMainModule) {
  generateSitemap().catch(console.error);
}

export { generateSitemap, STATIC_ROUTES, SITE_URL };
