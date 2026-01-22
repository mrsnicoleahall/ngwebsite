#!/usr/bin/env node

/**
 * RSS Feed Fetcher and Generator
 * Fetches RSS from Ghost and generates local copy + custom RSS feed
 */

import fs from 'fs';
import path from 'path';
import { fetchGhostPosts, transformGhostPost } from './ghost-api.js';

const GHOST_RSS_URL = 'https://nexgen-virtual-workplace.ghost.io/33c2aec106fbad586e95420c9ac638/rss';
const SITE_URL = 'https://nexgenworkplace.com';

/**
 * Fetch original RSS from Ghost
 */
async function fetchGhostRss() {
  try {
    const response = await fetch(GHOST_RSS_URL);
    if (!response.ok) {
      throw new Error(`RSS fetch error: ${response.status}`);
    }
    return await response.text();
  } catch (error) {
    console.error('Error fetching Ghost RSS:', error.message);
    return null;
  }
}

/**
 * Generate custom RSS feed with site branding
 */
function generateCustomRss(posts) {
  const now = new Date().toUTCString();

  const items = posts.map(post => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${SITE_URL}/blog/${post.slug}</link>
      <guid isPermaLink="true">${SITE_URL}/blog/${post.slug}</guid>
      <description><![CDATA[${post.excerpt}]]></description>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <author>contact@nexgenworkplace.com (${post.author})</author>
      ${post.tags.map(tag => `<category><![CDATA[${tag}]]></category>`).join('\n      ')}
      ${post.image ? `<enclosure url="${post.image}" type="image/jpeg"/>` : ''}
      <content:encoded><![CDATA[${post.content}]]></content:encoded>
    </item>`).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
  xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:dc="http://purl.org/dc/elements/1.1/"
  xmlns:atom="http://www.w3.org/2005/Atom"
  xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>NexGen Virtual Workplace Blog</title>
    <description>Insights on remote work, virtual collaboration, and the future of work from NexGen Virtual Workplace</description>
    <link>${SITE_URL}/blog</link>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
    <language>en-US</language>
    <lastBuildDate>${now}</lastBuildDate>
    <pubDate>${now}</pubDate>
    <ttl>60</ttl>
    <image>
      <url>https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/nexgenvirtualoffice1-16rGq.png</url>
      <title>NexGen Virtual Workplace</title>
      <link>${SITE_URL}</link>
    </image>
    <copyright>Copyright ${new Date().getFullYear()} NexGen Virtual Workplace. All rights reserved.</copyright>
    <managingEditor>contact@nexgenworkplace.com (NexGen Team)</managingEditor>
    <webMaster>contact@nexgenworkplace.com (NexGen Team)</webMaster>
${items}
  </channel>
</rss>`;
}

/**
 * Generate Atom feed
 */
function generateAtomFeed(posts) {
  const now = new Date().toISOString();

  const entries = posts.map(post => `
  <entry>
    <title><![CDATA[${post.title}]]></title>
    <link href="${SITE_URL}/blog/${post.slug}" rel="alternate" type="text/html"/>
    <id>${SITE_URL}/blog/${post.slug}</id>
    <published>${new Date(post.date).toISOString()}</published>
    <updated>${new Date(post.updatedAt || post.date).toISOString()}</updated>
    <author>
      <name>${post.author}</name>
    </author>
    <summary type="html"><![CDATA[${post.excerpt}]]></summary>
    <content type="html"><![CDATA[${post.content}]]></content>
    ${post.tags.map(tag => `<category term="${tag}"/>`).join('\n    ')}
  </entry>`).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>NexGen Virtual Workplace Blog</title>
  <subtitle>Insights on remote work, virtual collaboration, and the future of work</subtitle>
  <link href="${SITE_URL}/blog" rel="alternate" type="text/html"/>
  <link href="${SITE_URL}/atom.xml" rel="self" type="application/atom+xml"/>
  <id>${SITE_URL}/blog</id>
  <updated>${now}</updated>
  <author>
    <name>NexGen Team</name>
    <email>contact@nexgenworkplace.com</email>
  </author>
  <rights>Copyright ${new Date().getFullYear()} NexGen Virtual Workplace</rights>
  <icon>https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/nexgenvirtualoffice1-16rGq.png</icon>
${entries}
</feed>`;
}

/**
 * Generate JSON Feed
 */
function generateJsonFeed(posts) {
  return JSON.stringify({
    version: 'https://jsonfeed.org/version/1.1',
    title: 'NexGen Virtual Workplace Blog',
    home_page_url: `${SITE_URL}/blog`,
    feed_url: `${SITE_URL}/feed.json`,
    description: 'Insights on remote work, virtual collaboration, and the future of work',
    icon: 'https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/nexgenvirtualoffice1-16rGq.png',
    favicon: `${SITE_URL}/favicon.ico`,
    authors: [{
      name: 'NexGen Team',
      url: SITE_URL
    }],
    language: 'en-US',
    items: posts.map(post => ({
      id: `${SITE_URL}/blog/${post.slug}`,
      url: `${SITE_URL}/blog/${post.slug}`,
      title: post.title,
      content_html: post.content,
      summary: post.excerpt,
      image: post.image,
      date_published: new Date(post.date).toISOString(),
      date_modified: new Date(post.updatedAt || post.date).toISOString(),
      authors: [{ name: post.author }],
      tags: post.tags
    }))
  }, null, 2);
}

async function generateRssFeeds() {
  console.log('📡 Generating RSS feeds...');

  const publicDir = path.join(process.cwd(), 'public');

  // Fetch Ghost RSS and save as-is
  const ghostRss = await fetchGhostRss();
  if (ghostRss) {
    fs.writeFileSync(path.join(publicDir, 'ghost-rss.xml'), ghostRss, 'utf8');
    console.log('✅ Ghost RSS feed saved');
  }

  // Generate custom feeds from Ghost API
  try {
    const ghostPosts = await fetchGhostPosts();
    const posts = ghostPosts.map(transformGhostPost);

    if (posts.length > 0) {
      // RSS 2.0
      fs.writeFileSync(path.join(publicDir, 'rss.xml'), generateCustomRss(posts), 'utf8');
      console.log('✅ RSS 2.0 feed generated');

      // Atom
      fs.writeFileSync(path.join(publicDir, 'atom.xml'), generateAtomFeed(posts), 'utf8');
      console.log('✅ Atom feed generated');

      // JSON Feed
      fs.writeFileSync(path.join(publicDir, 'feed.json'), generateJsonFeed(posts), 'utf8');
      console.log('✅ JSON feed generated');

      console.log(`✅ All feeds generated with ${posts.length} posts`);
    } else {
      console.log('⚠️  No posts found, skipping custom feed generation');
    }
  } catch (error) {
    console.error('⚠️  Error generating custom feeds:', error.message);
  }
}

// CLI execution
const isMainModule = import.meta.url === `file://${process.argv[1]}`;

if (isMainModule) {
  generateRssFeeds().catch(console.error);
}

export { generateRssFeeds, fetchGhostRss };
