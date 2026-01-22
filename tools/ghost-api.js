#!/usr/bin/env node

/**
 * Ghost CMS API Integration
 * Fetches blog posts from Ghost CMS and generates static data
 */

const GHOST_URL = 'https://nexgen-virtual-workplace.ghost.io';
const GHOST_CONTENT_API_KEY = '32201bccab02ec67360dbb7d38';
const GHOST_API_VERSION = 'v5.0';

/**
 * Fetch posts from Ghost CMS
 */
export async function fetchGhostPosts(options = {}) {
  const {
    limit = 'all',
    include = 'tags,authors',
    fields = 'id,slug,title,html,excerpt,feature_image,published_at,updated_at,reading_time,meta_title,meta_description,og_title,og_description,og_image,twitter_title,twitter_description,twitter_image'
  } = options;

  const url = new URL(`${GHOST_URL}/ghost/api/content/posts/`);
  url.searchParams.set('key', GHOST_CONTENT_API_KEY);
  url.searchParams.set('limit', limit);
  url.searchParams.set('include', include);
  url.searchParams.set('fields', fields);

  try {
    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`Ghost API error: ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    return data.posts || [];
  } catch (error) {
    console.error('Error fetching Ghost posts:', error.message);
    return [];
  }
}

/**
 * Fetch a single post by slug
 */
export async function fetchGhostPostBySlug(slug) {
  const url = new URL(`${GHOST_URL}/ghost/api/content/posts/slug/${slug}/`);
  url.searchParams.set('key', GHOST_CONTENT_API_KEY);
  url.searchParams.set('include', 'tags,authors');

  try {
    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`Ghost API error: ${response.status}`);
    }
    const data = await response.json();
    return data.posts?.[0] || null;
  } catch (error) {
    console.error('Error fetching Ghost post:', error.message);
    return null;
  }
}

/**
 * Fetch all tags from Ghost
 */
export async function fetchGhostTags() {
  const url = new URL(`${GHOST_URL}/ghost/api/content/tags/`);
  url.searchParams.set('key', GHOST_CONTENT_API_KEY);
  url.searchParams.set('limit', 'all');

  try {
    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`Ghost API error: ${response.status}`);
    }
    const data = await response.json();
    return data.tags || [];
  } catch (error) {
    console.error('Error fetching Ghost tags:', error.message);
    return [];
  }
}

/**
 * Transform Ghost post to app-compatible format
 */
export function transformGhostPost(post) {
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt || post.custom_excerpt || '',
    content: post.html,
    author: post.authors?.[0]?.name || 'NexGen Team',
    authorImage: post.authors?.[0]?.profile_image || null,
    date: post.published_at?.split('T')[0] || new Date().toISOString().split('T')[0],
    updatedAt: post.updated_at,
    category: post.tags?.[0]?.name || 'General',
    tags: post.tags?.map(t => t.name) || [],
    readTime: `${post.reading_time || 5} min read`,
    image: post.feature_image || 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1200',
    // SEO fields
    metaTitle: post.meta_title || post.title,
    metaDescription: post.meta_description || post.excerpt,
    ogTitle: post.og_title || post.title,
    ogDescription: post.og_description || post.excerpt,
    ogImage: post.og_image || post.feature_image,
    twitterTitle: post.twitter_title || post.title,
    twitterDescription: post.twitter_description || post.excerpt,
    twitterImage: post.twitter_image || post.feature_image
  };
}

/**
 * Generate blog posts data file for build
 */
export async function generateBlogPostsData() {
  const posts = await fetchGhostPosts();
  return posts.map(transformGhostPost);
}

// CLI execution
const isMainModule = import.meta.url === `file://${process.argv[1]}`;

if (isMainModule) {
  console.log('🔄 Fetching Ghost CMS posts...');
  generateBlogPostsData().then(posts => {
    console.log(`✅ Fetched ${posts.length} posts from Ghost CMS`);
    console.log(JSON.stringify(posts, null, 2));
  });
}
