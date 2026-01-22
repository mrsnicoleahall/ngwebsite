#!/usr/bin/env node

/**
 * Image Optimization Script
 * Optimizes images in the public folder and generates WebP/AVIF versions
 */

import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const PUBLIC_DIR = path.join(process.cwd(), 'public');
const IMAGES_DIR = path.join(PUBLIC_DIR, 'images');
const OPTIMIZED_DIR = path.join(PUBLIC_DIR, 'images', 'optimized');

const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
const SIZES = [320, 640, 768, 1024, 1280, 1920];

// Quality settings
const QUALITY = {
  webp: 80,
  avif: 65,
  jpeg: 80,
  png: 80
};

/**
 * Find all images in a directory recursively
 */
function findImages(dir, images = []) {
  if (!fs.existsSync(dir)) return images;

  const files = fs.readdirSync(dir);

  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory() && !file.includes('optimized')) {
      findImages(filePath, images);
    } else if (stat.isFile()) {
      const ext = path.extname(file).toLowerCase();
      if (IMAGE_EXTENSIONS.includes(ext)) {
        images.push(filePath);
      }
    }
  }

  return images;
}

/**
 * Optimize a single image
 */
async function optimizeImage(inputPath, outputDir) {
  const filename = path.basename(inputPath, path.extname(inputPath));
  const relativePath = path.relative(IMAGES_DIR, path.dirname(inputPath));
  const targetDir = path.join(outputDir, relativePath);

  // Ensure output directory exists
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const image = sharp(inputPath);
  const metadata = await image.metadata();

  const results = [];

  // Generate responsive sizes
  for (const width of SIZES) {
    if (width > metadata.width) continue;

    const suffix = `-${width}w`;

    // WebP version
    const webpPath = path.join(targetDir, `${filename}${suffix}.webp`);
    await sharp(inputPath)
      .resize(width, null, { withoutEnlargement: true })
      .webp({ quality: QUALITY.webp })
      .toFile(webpPath);
    results.push(webpPath);

    // AVIF version
    const avifPath = path.join(targetDir, `${filename}${suffix}.avif`);
    await sharp(inputPath)
      .resize(width, null, { withoutEnlargement: true })
      .avif({ quality: QUALITY.avif })
      .toFile(avifPath);
    results.push(avifPath);

    // Optimized original format
    const ext = path.extname(inputPath).toLowerCase();
    const optimizedPath = path.join(targetDir, `${filename}${suffix}${ext}`);

    if (ext === '.png') {
      await sharp(inputPath)
        .resize(width, null, { withoutEnlargement: true })
        .png({ quality: QUALITY.png, compressionLevel: 9 })
        .toFile(optimizedPath);
    } else {
      await sharp(inputPath)
        .resize(width, null, { withoutEnlargement: true })
        .jpeg({ quality: QUALITY.jpeg, mozjpeg: true })
        .toFile(optimizedPath);
    }
    results.push(optimizedPath);
  }

  // Also create full-size optimized versions
  const webpFullPath = path.join(targetDir, `${filename}.webp`);
  await sharp(inputPath).webp({ quality: QUALITY.webp }).toFile(webpFullPath);

  const avifFullPath = path.join(targetDir, `${filename}.avif`);
  await sharp(inputPath).avif({ quality: QUALITY.avif }).toFile(avifFullPath);

  return results;
}

/**
 * Generate image manifest for responsive images
 */
function generateImageManifest(optimizedImages) {
  const manifest = {};

  for (const imagePath of optimizedImages) {
    const relativePath = path.relative(OPTIMIZED_DIR, imagePath);
    const parts = path.parse(relativePath);
    const match = parts.name.match(/^(.+?)(-\d+w)?$/);

    if (match) {
      const baseName = match[1];
      const key = path.join(parts.dir, baseName);

      if (!manifest[key]) {
        manifest[key] = {
          original: key,
          formats: {},
          sizes: []
        };
      }

      const ext = parts.ext.slice(1);
      const widthMatch = parts.name.match(/-(\d+)w$/);
      const width = widthMatch ? parseInt(widthMatch[1]) : 'full';

      if (!manifest[key].formats[ext]) {
        manifest[key].formats[ext] = {};
      }
      manifest[key].formats[ext][width] = `/images/optimized/${relativePath}`;

      if (typeof width === 'number' && !manifest[key].sizes.includes(width)) {
        manifest[key].sizes.push(width);
      }
    }
  }

  // Sort sizes
  for (const key of Object.keys(manifest)) {
    manifest[key].sizes.sort((a, b) => a - b);
  }

  return manifest;
}

async function optimizeAllImages() {
  console.log('🖼️  Starting image optimization...');

  // Ensure directories exist
  if (!fs.existsSync(IMAGES_DIR)) {
    fs.mkdirSync(IMAGES_DIR, { recursive: true });
    console.log('📁 Created images directory');
  }

  if (!fs.existsSync(OPTIMIZED_DIR)) {
    fs.mkdirSync(OPTIMIZED_DIR, { recursive: true });
  }

  const images = findImages(IMAGES_DIR);

  if (images.length === 0) {
    console.log('ℹ️  No images found to optimize');
    return;
  }

  console.log(`📸 Found ${images.length} images to optimize`);

  const allOptimized = [];

  for (const imagePath of images) {
    try {
      console.log(`  Processing: ${path.relative(IMAGES_DIR, imagePath)}`);
      const optimized = await optimizeImage(imagePath, OPTIMIZED_DIR);
      allOptimized.push(...optimized);
    } catch (error) {
      console.error(`  ❌ Error processing ${imagePath}:`, error.message);
    }
  }

  // Generate manifest
  const manifest = generateImageManifest(allOptimized);
  const manifestPath = path.join(PUBLIC_DIR, 'image-manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');

  console.log(`✅ Optimized ${images.length} images`);
  console.log(`✅ Generated ${allOptimized.length} optimized versions`);
  console.log(`✅ Image manifest saved to ${manifestPath}`);
}

// CLI execution
const isMainModule = import.meta.url === `file://${process.argv[1]}`;

if (isMainModule) {
  optimizeAllImages().catch(console.error);
}

export { optimizeAllImages, findImages };
