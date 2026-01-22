#!/usr/bin/env node

/**
 * Blog Data Generator
 * Fetches posts from Ghost CMS and generates static blog data file
 */

import fs from 'fs';
import path from 'path';
import { fetchGhostPosts, transformGhostPost } from './ghost-api.js';

const OUTPUT_PATH = path.join(process.cwd(), 'src', 'data', 'blogPosts.js');

async function generateBlogData() {
  console.log('📝 Generating blog data from Ghost CMS...');

  try {
    const ghostPosts = await fetchGhostPosts();

    if (ghostPosts.length === 0) {
      console.log('⚠️  No posts found in Ghost CMS');
      return;
    }

    const posts = ghostPosts.map(transformGhostPost);

    // Generate the JavaScript module
    const moduleContent = `/**
 * Blog Posts Data
 * Auto-generated from Ghost CMS on ${new Date().toISOString()}
 * DO NOT EDIT MANUALLY - This file is regenerated on every build
 */

export const blogPosts = ${JSON.stringify(posts, null, 2)};

// Pre-computed exports for filtering UI
export const allTags = [...new Set(blogPosts.flatMap(post => post.tags))];
export const allCategories = ['All', ...new Set(blogPosts.map(post => post.category))];

// Helper functions
export function getPostBySlug(slug) {
  return blogPosts.find(post => post.slug === slug);
}

export function getPostsByTag(tag) {
  return blogPosts.filter(post =>
    post.tags.some(t => t.toLowerCase() === tag.toLowerCase())
  );
}

export function getPostsByCategory(category) {
  return blogPosts.filter(post =>
    post.category.toLowerCase() === category.toLowerCase()
  );
}

export function getRecentPosts(limit = 5) {
  return [...blogPosts]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, limit);
}

export function getAllTags() {
  const tags = new Set();
  blogPosts.forEach(post => post.tags.forEach(tag => tags.add(tag)));
  return Array.from(tags).sort();
}

export function getAllCategories() {
  const categories = new Set();
  blogPosts.forEach(post => categories.add(post.category));
  return Array.from(categories).sort();
}

export default blogPosts;
`;

    // Ensure the data directory exists
    const dataDir = path.dirname(OUTPUT_PATH);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    fs.writeFileSync(OUTPUT_PATH, moduleContent, 'utf8');

    console.log(`✅ Generated blog data with ${posts.length} posts`);
    console.log(`   Categories: ${[...new Set(posts.map(p => p.category))].join(', ')}`);
    console.log(`   Tags: ${[...new Set(posts.flatMap(p => p.tags))].length} unique tags`);

    return posts;
  } catch (error) {
    console.error('❌ Error generating blog data:', error.message);
    throw error;
  }
}

// CLI execution
const isMainModule = import.meta.url === `file://${process.argv[1]}`;

if (isMainModule) {
  generateBlogData().catch(console.error);
}

export { generateBlogData };
