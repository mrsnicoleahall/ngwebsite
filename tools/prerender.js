#!/usr/bin/env node

/**
 * Static HTML Pre-renderer
 * Generates static HTML files for each route using Puppeteer
 * This runs after the Vite build to create SEO-friendly static pages
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer } from 'http';
import puppeteer from 'puppeteer';
import { getAllRoutes } from './prerender-routes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(process.cwd(), 'dist');
const PORT = 4173;

/**
 * Simple static file server
 */
function createStaticServer(distDir, port) {
  return new Promise((resolve) => {
    const server = createServer((req, res) => {
      let filePath = path.join(distDir, req.url === '/' ? 'index.html' : req.url);

      // Handle SPA routing - serve index.html for routes without extensions
      if (!path.extname(filePath) || !fs.existsSync(filePath)) {
        filePath = path.join(distDir, 'index.html');
      }

      const extname = path.extname(filePath);
      const contentTypes = {
        '.html': 'text/html',
        '.js': 'application/javascript',
        '.css': 'text/css',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.svg': 'image/svg+xml',
        '.woff': 'font/woff',
        '.woff2': 'font/woff2',
        '.ttf': 'font/ttf',
        '.ico': 'image/x-icon',
      };

      const contentType = contentTypes[extname] || 'application/octet-stream';

      fs.readFile(filePath, (err, content) => {
        if (err) {
          if (err.code === 'ENOENT') {
            // Serve index.html for SPA routes
            fs.readFile(path.join(distDir, 'index.html'), (err2, content2) => {
              if (err2) {
                res.writeHead(500);
                res.end('Server error');
                return;
              }
              res.writeHead(200, { 'Content-Type': 'text/html' });
              res.end(content2, 'utf-8');
            });
          } else {
            res.writeHead(500);
            res.end(`Server error: ${err.code}`);
          }
        } else {
          res.writeHead(200, { 'Content-Type': contentType });
          res.end(content, 'utf-8');
        }
      });
    });

    server.listen(port, () => {
      resolve(server);
    });
  });
}

/**
 * Render a single route and save HTML
 */
async function renderRoute(browser, route, baseUrl) {
  const page = await browser.newPage();

  try {
    const url = `${baseUrl}${route}`;

    // Navigate to the page
    await page.goto(url, {
      waitUntil: 'networkidle0',
      timeout: 30000,
    });

    // Wait for React to render
    await page.waitForSelector('#root', { timeout: 10000 });

    // Additional wait for dynamic content
    await new Promise(resolve => setTimeout(resolve, 500));

    // Get the full HTML
    let html = await page.content();

    // Clean up development-only scripts and attributes
    html = html
      // Remove HMR and dev scripts
      .replace(/<script[^>]*type="module"[^>]*>[\s\S]*?<\/script>/gi, (match) => {
        // Keep only essential scripts
        if (match.includes('src="/assets/') || match.includes('modulepreload')) {
          return match;
        }
        return '';
      })
      // Remove data-reactroot if present
      .replace(/ data-reactroot=""/g, '');

    // Determine output path
    let outputPath;
    if (route === '/') {
      outputPath = path.join(DIST_DIR, 'index.html');
    } else if (route === '/404') {
      outputPath = path.join(DIST_DIR, '404.html');
    } else {
      // Create directory structure: /about -> /about/index.html
      const routeDir = path.join(DIST_DIR, route);
      if (!fs.existsSync(routeDir)) {
        fs.mkdirSync(routeDir, { recursive: true });
      }
      outputPath = path.join(routeDir, 'index.html');
    }

    // Write the HTML file
    fs.writeFileSync(outputPath, html, 'utf8');

    return { route, success: true, outputPath };
  } catch (error) {
    return { route, success: false, error: error.message };
  } finally {
    await page.close();
  }
}

/**
 * Main prerender function
 */
async function prerender() {
  console.log('🔄 Starting static HTML pre-rendering...\n');

  // Check if dist exists
  if (!fs.existsSync(DIST_DIR)) {
    console.error('❌ dist/ directory not found. Run `vite build` first.');
    process.exit(1);
  }

  // Get all routes
  const routes = getAllRoutes();
  console.log(`📄 Found ${routes.length} routes to pre-render\n`);

  // Start static server
  console.log(`🌐 Starting local server on port ${PORT}...`);
  const server = await createStaticServer(DIST_DIR, PORT);
  const baseUrl = `http://localhost:${PORT}`;

  // Launch Puppeteer
  console.log('🚀 Launching browser...\n');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const results = {
    success: [],
    failed: [],
  };

  // Process routes in batches to avoid overwhelming the browser
  const BATCH_SIZE = 5;
  for (let i = 0; i < routes.length; i += BATCH_SIZE) {
    const batch = routes.slice(i, i + BATCH_SIZE);
    const batchResults = await Promise.all(
      batch.map(route => renderRoute(browser, route, baseUrl))
    );

    for (const result of batchResults) {
      if (result.success) {
        results.success.push(result);
        console.log(`  ✅ ${result.route}`);
      } else {
        results.failed.push(result);
        console.log(`  ❌ ${result.route}: ${result.error}`);
      }
    }
  }

  // Cleanup
  await browser.close();
  server.close();

  // Summary
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('📊 Pre-render Summary');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`✅ Success: ${results.success.length}/${routes.length}`);

  if (results.failed.length > 0) {
    console.log(`❌ Failed: ${results.failed.length}`);
    for (const fail of results.failed) {
      console.log(`   - ${fail.route}: ${fail.error}`);
    }
  }

  // List generated HTML files
  const htmlFiles = countHtmlFiles(DIST_DIR);
  console.log(`📁 Total HTML files: ${htmlFiles}`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  if (results.failed.length > 0) {
    process.exit(1);
  }
}

/**
 * Count HTML files in directory recursively
 * Skips storybook directory
 */
function countHtmlFiles(dir, skipDirs = ['storybook']) {
  let count = 0;
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      if (!skipDirs.includes(file)) {
        count += countHtmlFiles(filePath, skipDirs);
      }
    } else if (file.endsWith('.html')) {
      count++;
    }
  }

  return count;
}

// CLI execution
prerender().catch(error => {
  console.error('❌ Pre-render failed:', error);
  process.exit(1);
});
