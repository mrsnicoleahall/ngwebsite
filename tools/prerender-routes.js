#!/usr/bin/env node

/**
 * Pre-render Routes Configuration
 * Defines all routes that should be pre-rendered as static HTML
 */

import fs from 'fs';
import path from 'path';

// Static routes that will always be pre-rendered
export const STATIC_ROUTES = [
  '/',
  '/about',
  '/solutions',
  '/smb-solutions',
  '/enterprise-solutions',
  '/bpo-solutions',
  '/ccaas-solutions',
  '/pricing',
  '/pricing/ccaas',
  '/blog',
  '/blog/archive',
  '/resources',
  '/contact',
  '/style-guide',
  '/use-cases',
  '/faq',
  '/get-started',
  '/book-demo',
  '/partners',
  '/privacy-policy',
  '/terms-of-service',
  '/terms-of-use',
  '/cookie-policy',
  '/404'
];

/**
 * Get dynamic blog post routes from generated data
 */
export function getBlogPostRoutes() {
  const blogDataPath = path.join(process.cwd(), 'src', 'data', 'blogPosts.js');

  if (!fs.existsSync(blogDataPath)) {
    console.log('⚠️  Blog data not found, skipping dynamic routes');
    return [];
  }

  try {
    const content = fs.readFileSync(blogDataPath, 'utf8');
    const slugMatches = content.matchAll(/"slug":\s*"([^"]+)"/g);
    const slugs = Array.from(slugMatches, m => m[1]);

    return slugs.map(slug => `/blog/${slug}`);
  } catch (error) {
    console.error('Error reading blog data:', error.message);
    return [];
  }
}

/**
 * Get tag archive routes
 */
export function getTagRoutes() {
  const blogDataPath = path.join(process.cwd(), 'src', 'data', 'blogPosts.js');

  if (!fs.existsSync(blogDataPath)) {
    return [];
  }

  try {
    const content = fs.readFileSync(blogDataPath, 'utf8');
    const tagMatches = content.matchAll(/"tags":\s*\[([\s\S]*?)\]/g);
    const tags = new Set();

    for (const match of tagMatches) {
      const tagStrings = match[1].match(/"([^"]+)"/g);
      if (tagStrings) {
        tagStrings.forEach(t => {
          const tag = t.replace(/"/g, '');
          tags.add(tag.toLowerCase().replace(/\s+/g, '-'));
        });
      }
    }

    return Array.from(tags).map(tag => `/blog/tag/${tag}`);
  } catch (error) {
    return [];
  }
}

/**
 * Get all routes for pre-rendering
 */
export function getAllRoutes() {
  const staticRoutes = STATIC_ROUTES;
  const blogRoutes = getBlogPostRoutes();
  const tagRoutes = getTagRoutes();

  return [...staticRoutes, ...blogRoutes, ...tagRoutes];
}

// CLI execution
const isMainModule = import.meta.url === `file://${process.argv[1]}`;

if (isMainModule) {
  const routes = getAllRoutes();
  console.log('Routes to pre-render:', routes.length);
  console.log(routes.join('\n'));
}

export default getAllRoutes;
