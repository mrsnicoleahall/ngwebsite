#!/usr/bin/env node

/**
 * Pre-build Script
 * Runs all generation tasks before the main Vite build
 */

import { generateBlogData } from './generate-blog-data.js';
import { generateSitemap } from './generate-sitemap.js';
import { generateRssFeeds } from './fetch-rss.js';
import { generateAiOptimizationFiles } from './generate-ai-files.js';
import { optimizeAllImages } from './optimize-images.js';

const TASKS = [
  { name: 'Blog Data', fn: generateBlogData },
  { name: 'Sitemap', fn: generateSitemap },
  { name: 'RSS Feeds', fn: generateRssFeeds },
  { name: 'AI Files', fn: generateAiOptimizationFiles },
  { name: 'Image Optimization', fn: optimizeAllImages }
];

async function runPrebuild() {
  console.log('🚀 Starting pre-build tasks...\n');
  const startTime = Date.now();

  const results = {
    success: [],
    failed: []
  };

  for (const task of TASKS) {
    const taskStart = Date.now();
    console.log(`\n━━━ ${task.name} ━━━`);

    try {
      await task.fn();
      const duration = Date.now() - taskStart;
      results.success.push({ name: task.name, duration });
      console.log(`✅ ${task.name} completed in ${duration}ms`);
    } catch (error) {
      results.failed.push({ name: task.name, error: error.message });
      console.error(`❌ ${task.name} failed: ${error.message}`);
    }
  }

  const totalDuration = Date.now() - startTime;

  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('📊 Pre-build Summary');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`✅ Successful: ${results.success.length}/${TASKS.length}`);

  if (results.failed.length > 0) {
    console.log(`❌ Failed: ${results.failed.length}`);
    for (const fail of results.failed) {
      console.log(`   - ${fail.name}: ${fail.error}`);
    }
  }

  console.log(`⏱️  Total time: ${totalDuration}ms`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  // Exit with error code if any task failed (but don't stop the build)
  if (results.failed.length > 0) {
    console.log('⚠️  Some tasks failed, but continuing with build...');
  }
}

runPrebuild().catch(error => {
  console.error('❌ Pre-build script error:', error);
  // Don't exit with error to allow build to continue
});
