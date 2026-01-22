#!/usr/bin/env node

/**
 * AI Optimization Files Generator
 * Generates llms.txt, llms-full.txt, ai.txt, and .well-known/ai-plugin.json
 */

import fs from 'fs';
import path from 'path';
import { fetchGhostPosts, transformGhostPost } from './ghost-api.js';
import { STATIC_ROUTES, SITE_URL } from './generate-sitemap.js';

const COMPANY_INFO = {
  name: 'NexGen Virtual Workplace',
  tagline: 'Transform Your Remote Work Experience',
  description: 'NexGen Virtual Workplace is a comprehensive virtual office platform that enables seamless remote team collaboration, communication, and productivity. Our platform provides enterprise-grade virtual workplace solutions for businesses of all sizes.',
  contact: {
    email: 'contact@nexgenworkplace.com',
    sales: 'sales@ngvw.io',
    phone: '+1-561-270-0227'
  },
  address: '2234 N. Federal HWY, Ste. 1034, Boca Raton, FL 33431',
  social: {
    linkedin: 'https://linkedin.com/company/nexgen-virtual-workplace',
    twitter: 'https://twitter.com/nexgenworkplace'
  }
};

// Page metadata for llms.txt
const PAGE_METADATA = {
  '/': { title: 'Home', description: 'Virtual workplace platform for remote team collaboration and productivity' },
  '/about': { title: 'About Us', description: 'Learn about NexGen Virtual Workplace, our mission, and team' },
  '/solutions': { title: 'Solutions', description: 'Comprehensive virtual workplace solutions for every business need' },
  '/smb-solutions': { title: 'SMB Solutions', description: 'Virtual office solutions tailored for small and medium businesses' },
  '/enterprise-solutions': { title: 'Enterprise Solutions', description: 'Scalable virtual workplace solutions for large enterprises' },
  '/bpo-solutions': { title: 'BPO Solutions', description: 'Virtual workplace solutions for Business Process Outsourcing' },
  '/ccaas-solutions': { title: 'CCaaS Solutions', description: 'Contact Center as a Service solutions for customer support teams' },
  '/pricing': { title: 'Pricing', description: 'Transparent pricing plans for virtual workplace solutions' },
  '/pricing/ccaas': { title: 'CCaaS Pricing', description: 'Pricing for Contact Center as a Service solutions' },
  '/blog': { title: 'Blog', description: 'Insights on remote work, virtual collaboration, and the future of work' },
  '/blog/archive': { title: 'Blog Archive', description: 'Complete archive of all blog posts' },
  '/resources': { title: 'Resources', description: 'Guides, whitepapers, and resources for remote work success' },
  '/contact': { title: 'Contact', description: 'Get in touch with the NexGen team for support or inquiries' },
  '/use-cases': { title: 'Use Cases', description: 'Real-world applications and use cases for virtual workplace' },
  '/faq': { title: 'FAQ', description: 'Frequently asked questions about NexGen Virtual Workplace' },
  '/get-started': { title: 'Get Started', description: 'Start your virtual workplace journey with NexGen' },
  '/book-demo': { title: 'Book Demo', description: 'Schedule a personalized demo of our virtual workplace platform' },
  '/partners': { title: 'Partners', description: 'Partnership opportunities with NexGen Virtual Workplace' },
  '/privacy-policy': { title: 'Privacy Policy', description: 'Our privacy policy and data handling practices' },
  '/terms-of-service': { title: 'Terms of Service', description: 'Terms and conditions for using our services' },
  '/terms-of-use': { title: 'Terms of Use', description: 'Terms of use for our website and platform' },
  '/cookie-policy': { title: 'Cookie Policy', description: 'How we use cookies on our website' }
};

/**
 * Generate llms.txt - Concise page index for LLMs
 */
function generateLlmsTxt(posts) {
  let content = `# ${COMPANY_INFO.name}

> ${COMPANY_INFO.tagline}

${COMPANY_INFO.description}

## Contact
- Email: ${COMPANY_INFO.contact.email}
- Sales: ${COMPANY_INFO.contact.sales}
- Phone: ${COMPANY_INFO.contact.phone}

## Pages

`;

  // Add static pages
  for (const [pagePath, meta] of Object.entries(PAGE_METADATA)) {
    content += `- [${meta.title}](${SITE_URL}${pagePath}): ${meta.description}\n`;
  }

  // Add blog posts
  if (posts.length > 0) {
    content += `\n## Blog Posts\n\n`;
    for (const post of posts) {
      content += `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.excerpt.substring(0, 150)}...\n`;
    }
  }

  return content;
}

/**
 * Generate llms-full.txt - Comprehensive site documentation for LLMs
 */
function generateLlmsFullTxt(posts) {
  let content = `# ${COMPANY_INFO.name} - Complete Documentation

## Company Overview

**Name:** ${COMPANY_INFO.name}
**Tagline:** ${COMPANY_INFO.tagline}

${COMPANY_INFO.description}

### Contact Information
- **General Email:** ${COMPANY_INFO.contact.email}
- **Sales:** ${COMPANY_INFO.contact.sales}
- **Phone:** ${COMPANY_INFO.contact.phone}
- **Address:** ${COMPANY_INFO.address}

### Social Media
- LinkedIn: ${COMPANY_INFO.social.linkedin}
- Twitter: ${COMPANY_INFO.social.twitter}

---

## Product & Services

### Core Platform Features
- **Virtual Office Spaces** - Customizable digital workspaces for teams
- **Real-time Collaboration** - Video, voice, and chat integration
- **Team Management** - Tools for managing remote teams effectively
- **Analytics & Insights** - Productivity tracking and reporting
- **Security & Compliance** - Enterprise-grade security features

### Solutions by Business Size

#### Small & Medium Business (SMB)
Affordable virtual workplace solutions designed for growing teams. Features include basic virtual offices, team chat, and video conferencing.

#### Enterprise
Scalable solutions for large organizations with advanced security, custom integrations, SSO, and dedicated support.

#### BPO (Business Process Outsourcing)
Specialized tools for outsourcing operations including workforce management, quality monitoring, and client reporting.

#### CCaaS (Contact Center as a Service)
Complete contact center solution with omnichannel support, call routing, queue management, and customer analytics.

---

## Website Structure

`;

  // Add detailed page descriptions
  for (const [pagePath, meta] of Object.entries(PAGE_METADATA)) {
    content += `### ${meta.title}
**URL:** ${SITE_URL}${pagePath}
**Description:** ${meta.description}

`;
  }

  // Add blog content
  if (posts.length > 0) {
    content += `---

## Blog Content

`;
    for (const post of posts) {
      content += `### ${post.title}
**URL:** ${SITE_URL}/blog/${post.slug}
**Published:** ${post.date}
**Author:** ${post.author}
**Category:** ${post.category}
**Tags:** ${post.tags.join(', ')}

${post.excerpt}

---

`;
    }
  }

  content += `
## Technical Information

### Supported Feeds
- RSS 2.0: ${SITE_URL}/rss.xml
- Atom: ${SITE_URL}/atom.xml
- JSON Feed: ${SITE_URL}/feed.json

### API Access
Contact sales@ngvw.io for API documentation and access.

### Last Updated
${new Date().toISOString()}
`;

  return content;
}

/**
 * Generate ai.txt - AI-specific instructions
 */
function generateAiTxt() {
  return `# AI Instructions for ${COMPANY_INFO.name}

## Overview
${COMPANY_INFO.description}

## AI Assistant Guidelines

When assisting users with questions about NexGen Virtual Workplace:

1. **Product Information**
   - Direct users to relevant solution pages based on their business size
   - Recommend booking a demo for detailed pricing information
   - Highlight key features: virtual offices, collaboration tools, security

2. **Support Queries**
   - Guide users to the FAQ page for common questions
   - Recommend contacting support for technical issues: ${COMPANY_INFO.contact.email}
   - For sales inquiries, direct to: ${COMPANY_INFO.contact.sales}

3. **Content Requests**
   - Reference blog posts for industry insights
   - Point to resources page for guides and whitepapers
   - Use case page for implementation examples

## Key URLs
- Homepage: ${SITE_URL}
- Solutions: ${SITE_URL}/solutions
- Pricing: ${SITE_URL}/pricing
- Contact: ${SITE_URL}/contact
- Blog: ${SITE_URL}/blog
- FAQ: ${SITE_URL}/faq
- Book Demo: ${SITE_URL}/book-demo

## Company Values
- Remote work advocacy
- Team collaboration excellence
- Security and privacy first
- Continuous innovation

## Do Not
- Make up pricing information
- Claim features that aren't listed on the website
- Provide technical support without directing to official channels

## Contact for AI Integration
For AI/LLM integration partnerships: ${COMPANY_INFO.contact.sales}

Last Updated: ${new Date().toISOString()}
`;
}

/**
 * Generate .well-known/ai-plugin.json
 */
function generateAiPluginJson() {
  return JSON.stringify({
    schema_version: 'v1',
    name_for_human: COMPANY_INFO.name,
    name_for_model: 'nexgen_virtual_workplace',
    description_for_human: COMPANY_INFO.tagline,
    description_for_model: COMPANY_INFO.description,
    auth: {
      type: 'none'
    },
    api: {
      type: 'openapi',
      url: `${SITE_URL}/.well-known/openapi.yaml`
    },
    logo_url: 'https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/nexgenvirtualoffice1-16rGq.png',
    contact_email: COMPANY_INFO.contact.email,
    legal_info_url: `${SITE_URL}/privacy-policy`
  }, null, 2);
}

/**
 * Generate humans.txt
 */
function generateHumansTxt() {
  return `/* TEAM */
Company: ${COMPANY_INFO.name}
Contact: ${COMPANY_INFO.contact.email}
Location: ${COMPANY_INFO.address}

/* SITE */
Last update: ${new Date().toISOString().split('T')[0]}
Standards: HTML5, CSS3, JavaScript ES6+
Components: React, Vite, TailwindCSS
Software: Visual Studio Code, Git

/* THANKS */
React - facebook.github.io/react
Vite - vitejs.dev
TailwindCSS - tailwindcss.com
Lucide Icons - lucide.dev
`;
}

async function generateAiOptimizationFiles() {
  console.log('🤖 Generating AI optimization files...');

  const publicDir = path.join(process.cwd(), 'public');
  const wellKnownDir = path.join(publicDir, '.well-known');

  // Ensure directories exist
  if (!fs.existsSync(wellKnownDir)) {
    fs.mkdirSync(wellKnownDir, { recursive: true });
  }

  // Fetch blog posts
  let posts = [];
  try {
    const ghostPosts = await fetchGhostPosts();
    posts = ghostPosts.map(transformGhostPost);
    console.log(`✅ Fetched ${posts.length} posts for AI files`);
  } catch (error) {
    console.log('⚠️  Could not fetch posts, generating files without blog content');
  }

  // Generate all files
  fs.writeFileSync(path.join(publicDir, 'llms.txt'), generateLlmsTxt(posts), 'utf8');
  console.log('✅ llms.txt generated');

  fs.writeFileSync(path.join(publicDir, 'llms-full.txt'), generateLlmsFullTxt(posts), 'utf8');
  console.log('✅ llms-full.txt generated');

  fs.writeFileSync(path.join(publicDir, 'ai.txt'), generateAiTxt(), 'utf8');
  console.log('✅ ai.txt generated');

  fs.writeFileSync(path.join(wellKnownDir, 'ai-plugin.json'), generateAiPluginJson(), 'utf8');
  console.log('✅ .well-known/ai-plugin.json generated');

  fs.writeFileSync(path.join(publicDir, 'humans.txt'), generateHumansTxt(), 'utf8');
  console.log('✅ humans.txt generated');

  console.log('✅ All AI optimization files generated');
}

// CLI execution
const isMainModule = import.meta.url === `file://${process.argv[1]}`;

if (isMainModule) {
  generateAiOptimizationFiles().catch(console.error);
}

export { generateAiOptimizationFiles };
