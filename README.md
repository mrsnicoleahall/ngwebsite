# NexGen Virtual Workplace

A modern, SEO-optimized React application for NexGen Virtual Workplace - a business communications platform designed for remote team collaboration, community, and culture.

## 🚀 Tech Stack

- **Framework**: React 18.3 with Vite 6
- **Styling**: TailwindCSS 3.4 with custom design system
- **Routing**: React Router DOM 6
- **Animations**: Framer Motion
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **SEO**: React Helmet with JSON-LD structured data
- **CMS**: Ghost CMS integration
- **Typography**: @tailwindcss/typography for rich content
- **Documentation**: Storybook 8.6

## 📁 Project Structure

```
nexgen/
├── public/                     # Static assets (auto-generated on build)
│   ├── robots.txt             # Search engine & AI crawler directives
│   ├── sitemap.xml            # Auto-generated sitemap
│   ├── rss.xml                # RSS 2.0 feed
│   ├── atom.xml               # Atom feed
│   ├── feed.json              # JSON feed
│   ├── llms.txt               # Comprehensive LLM documentation (~14 KB)
│   ├── llm.txt                # Duplicate of llms.txt
│   ├── ai.txt                 # AI assistant instructions
│   ├── humans.txt             # Human-readable credits
│   ├── .well-known/           # Well-known URIs
│   │   └── ai-plugin.json     # OpenAI plugin manifest
│   ├── brand/                 # Brand assets (logos, icons)
│   │   ├── NexGenLongLogo.*   # Horizontal logo (SVG, PNG, PNG@2x)
│   │   ├── NexGenTallLogo.*   # Vertical logo (SVG, PNG, PNG@2x)
│   │   ├── triangle.*         # Triangle icon (SVG, PNG, PNG@2x)
│   │   └── tinytriangle.*     # Small triangle (SVG, PNG, PNG@2x)
│   └── images/                # Image assets
│       └── optimized/         # Auto-optimized images
│
├── src/
│   ├── components/            # React components
│   │   ├── ui/               # Base UI components (Button, Input, etc.)
│   │   ├── Navigation.jsx    # Site navigation
│   │   ├── Footer.jsx        # Site footer
│   │   └── ...
│   │
│   ├── pages/                 # Page components (lazy-loaded)
│   │   ├── HomePage.jsx
│   │   ├── BlogPage.jsx
│   │   ├── BlogPostPage.jsx
│   │   └── ...
│   │
│   ├── data/                  # Static data
│   │   └── blogPosts.js      # Blog posts (auto-generated from Ghost)
│   │
│   ├── hooks/                 # Custom React hooks
│   │   └── useGhostPosts.js  # Ghost CMS data hook
│   │
│   ├── lib/                   # Utility libraries
│   │   ├── api.js            # API client for Cloudflare Workers
│   │   └── seo.js            # SEO schema generators
│   │
│   ├── stories/              # Storybook stories
│   │   ├── BrandAssets.stories.jsx  # Downloadable logos & icons
│   │   ├── Button.stories.jsx
│   │   ├── Colors.stories.jsx
│   │   └── Typography.stories.jsx
│   │
│   ├── App.jsx               # Main app component
│   └── index.css             # Global styles
│
├── tools/                     # Build tools and scripts
│   ├── prebuild.js           # Main pre-build orchestrator
│   ├── prerender.js          # Static HTML generator (Puppeteer)
│   ├── prerender-routes.js   # Route configuration for SSG
│   ├── ghost-api.js          # Ghost CMS API client
│   ├── generate-blog-data.js # Blog data generator
│   ├── generate-sitemap.js   # Sitemap generator
│   ├── fetch-rss.js          # RSS feed fetcher/generator
│   ├── generate-ai-files.js  # AI optimization files generator
│   └── optimize-images.js    # Image optimization script
│
├── .storybook/               # Storybook configuration
│   ├── main.ts
│   └── preview.ts
│
├── .workers/                  # Cloudflare Workers (backend)
│   ├── zoho/
│   │   └── worker.js         # Zoho CRM lead submission worker
│   └── ghost/
│       └── worker.js         # Ghost webhook → GitHub Actions relay
│
└── vite.config.js            # Vite configuration
```

## 🎨 Design System

The design system is documented in Storybook and the StyleGuidePage.

### Brand Colors

| Name | Hex | Tailwind Class | Usage |
|------|-----|----------------|-------|
| Primary Green | `#3FBA8F` | `brand-primary` | Main brand color, links, success |
| Accent Orange | `#F76E23` | `brand-accent` | CTAs, highlights, attention |
| Secondary Blue | `#1E3A5F` | `brand-secondary` | Professional backgrounds |
| Neutral Gray | `#6B7280` | `brand-gray` | Text, borders, muted elements |
| Dark Slate | `#0F172A` | `brand-dark` | Primary dark background |

### Brand Assets

Logo and icon assets are available in `/public/brand/` in multiple formats (SVG, PNG, PNG@2x).
View and download all assets in Storybook under **Brand > Assets**.

### Typography

- **Font Family**: Inter
- **H1**: `text-5xl md:text-7xl font-extrabold`
- **H2**: `text-4xl md:text-5xl font-bold`
- **H3**: `text-2xl md:text-3xl font-bold`
- **Body**: `text-base text-slate-400`

## 🛠️ Development

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
yarn install
```

### Environment Setup

Copy the example environment file and configure it for your setup:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and set your API base URL:

```bash
# Lead API Configuration
VITE_LEAD_API_BASE=https://ngvw-zoho-leads.mrsnicoleahall.workers.dev
```

This environment variable is required for the contact and demo request forms to work.

### Development Server

```bash
yarn dev
```

The app will be available at `http://localhost:3000`

### Storybook

```bash
yarn storybook
```

Storybook will be available at `http://localhost:6006`

## 📦 Build

### Production Build

```bash
yarn build
```

This command runs the following steps:
1. **Pre-build**: Fetches Ghost CMS content, generates sitemap, RSS feeds, AI files, llms.txt
2. **Vite Build**: Compiles and optimizes the React application
3. **Pre-render**: Generates static HTML for every route (SEO-optimized)

### Static HTML Generation

The build generates individual HTML files for every route, not just a single SPA index.html:

```
dist/
├── index.html              # Homepage
├── 404.html                # 404 page
├── about/index.html        # /about
├── blog/index.html         # /blog
├── blog/archive/index.html # /blog/archive
├── blog/[slug]/index.html  # Individual blog posts
├── blog/tag/[tag]/index.html # Tag archive pages
├── contact/index.html      # /contact
├── pricing/index.html      # /pricing
├── pricing/ccaas/index.html # /pricing/ccaas
└── ... (all 30+ routes)
```

This provides:
- **SEO Benefits**: Each page is fully rendered HTML with meta tags
- **Fast Initial Load**: No JavaScript required for first contentful paint
- **Social Sharing**: Open Graph and Twitter cards work correctly
- **Crawler Friendly**: Search engines can index all content

### Build Commands

| Command | Description |
|---------|-------------|
| `yarn build` | Full build: prebuild + vite + prerender |
| `yarn build:spa` | SPA build only (no prerendering) |
| `yarn prerender` | Run prerender step only (requires dist/) |

### Individual Generators

```bash
# Generate blog data from Ghost CMS
yarn generate:blog

# Generate sitemap.xml
yarn generate:sitemap

# Generate RSS/Atom/JSON feeds
yarn generate:rss

# Generate AI optimization files
yarn generate:ai

# Optimize images
yarn generate:images

# Run all generators
yarn generate:all
```

### Build Storybook

```bash
yarn build-storybook
```

## 🔍 SEO Features

### Meta Tags
Every page includes:
- Title and description meta tags
- Open Graph tags (og:title, og:description, og:image, og:url)
- Twitter Card tags
- Canonical URLs
- Keywords

### Structured Data (JSON-LD)
- **Organization Schema**: Company information
- **WebSite Schema**: Site-wide search action
- **BlogPosting Schema**: Individual blog posts
- **BreadcrumbList Schema**: Navigation breadcrumbs
- **FAQPage Schema**: FAQ pages
- **SoftwareApplication Schema**: Product information

### AI Optimization Files

Following the [llms.txt specification](https://llmstxt.org/), comprehensive AI-ready documentation is generated on every build:

| File | Size | Description |
|------|------|-------------|
| `llms.txt` | ~14 KB | Comprehensive site documentation for LLMs |
| `llm.txt` | ~14 KB | Duplicate of llms.txt (alternate naming) |
| `ai.txt` | ~2 KB | AI assistant behavioral instructions |
| `robots.txt` | ~1 KB | Search engine and AI crawler directives |
| `humans.txt` | ~0.5 KB | Human-readable site credits |
| `.well-known/ai-plugin.json` | ~0.5 KB | OpenAI plugin manifest |

**llms.txt Contents:**
- Company information and contact details
- Product descriptions and features
- Solutions by business type (SMB, Enterprise, BPO, CCaaS)
- Pricing tiers and plans
- Integrations (Slack, Teams, Salesforce, etc.)
- Use cases and benefits
- FAQ content
- All website pages with descriptions
- Blog articles (pulled from Ghost CMS)
- Technical information (feeds, security, API)
- AI crawler welcome directives

### Feeds
- RSS 2.0: `/rss.xml`
- Atom: `/atom.xml`
- JSON Feed: `/feed.json`

## 📝 Lead Submission API

Forms submit to a Cloudflare Worker backend that integrates with Zoho CRM.

### Configuration

Set `VITE_LEAD_API_BASE` in `.env.local` (see Environment Setup above).

### Endpoints

| Endpoint | Form | Method |
|----------|------|--------|
| `/api/leads/contact-message` | Contact form | POST |
| `/api/leads/demo-request` | Demo booking | POST |

### Payload Fields

**Contact Form:**
- `fullName` (required)
- `email` (required)
- `company`
- `phone`
- `message` (required)
- `leadSource` (auto: "WebsiteLead")
- `description` (auto-generated)

**Demo Request:**
- `fullName` (required)
- `workEmail` (required)
- `phoneNumber`
- `companyName` (required)
- `numberOfUsers` (required)
- `preferredDemoTime` (required, array: ["Morning", "Afternoon", "Evening"])
- `leadSource` (auto: "WebsiteLead")
- `description` (auto-generated)

### Spam Protection

Both forms include a hidden honeypot field (`website`). If filled by bots, the submission silently "succeeds" without calling the API.

## 👻 Ghost CMS Integration

The blog content is pulled from Ghost CMS at build time.

### Configuration

Environment variables (in `tools/ghost-api.js`):
- `GHOST_URL`: `https://nexgen-virtual-workplace.ghost.io`
- `GHOST_CONTENT_API_KEY`: Your Ghost Content API key

### How It Works

1. At build time, `generate-blog-data.js` fetches all posts from Ghost
2. Posts are transformed and saved to `src/data/blogPosts.js`
3. RSS/Atom/JSON feeds are generated from the same content
4. Sitemap is updated with all blog post URLs

### Adding New Blog Posts

1. Create and publish posts in Ghost CMS
2. The Ghost webhook triggers the Ghost Worker, which dispatches a GitHub Action
3. GitHub Actions runs `yarn build` and deploys the updated site

## ☁️ Cloudflare Workers

The backend consists of two Cloudflare Workers stored in the `.workers/` directory. These workers are deployed separately from the frontend.

### Zoho Lead Worker (`.workers/zoho/worker.js`)

Handles form submissions from the website and creates leads in Zoho CRM.

**Deployed URL:** `https://ngvw-zoho-leads.mrsnicoleahall.workers.dev`

**Endpoints:**

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/leads/contact-message` | POST | Contact form submissions |
| `/api/leads/demo-request` | POST | Demo request submissions |
| `/zoho/callback` | GET | OAuth callback for initial token exchange |

**Features:**
- OAuth 2.0 refresh token flow for Zoho API authentication
- Optional KV storage for access token caching (50-minute TTL)
- Automatic name splitting (first/last) for Zoho Lead fields
- CORS headers for frontend integration

**Required Environment Variables (Secrets):**

| Variable | Description |
|----------|-------------|
| `ZOHO_CLIENT_ID` | Zoho API Console client ID |
| `ZOHO_CLIENT_SECRET` | Zoho API Console client secret |
| `ZOHO_REFRESH_TOKEN` | Long-lived refresh token (obtained via OAuth callback) |
| `ZOHO_REDIRECT_URI` | OAuth redirect URI (e.g., `https://ngvw-zoho-leads.mrsnicoleahall.workers.dev/zoho/callback`) |
| `ZOHO_ACCOUNTS_BASE_URL` | Zoho accounts URL (e.g., `https://accounts.zoho.com`) |
| `ZOHO_CRM_API_BASE_URL` | Zoho CRM API URL (e.g., `https://www.zohoapis.com`) |
| `TOKEN_KV` | (Optional) KV namespace binding for token caching |

### Ghost Webhook Worker (`.workers/ghost/worker.js`)

Receives webhook events from Ghost CMS and triggers GitHub Actions to rebuild and deploy the site.

**Deployed URL:** Configure in Ghost Admin → Integrations → Webhooks

**How It Works:**
1. Ghost sends a POST request when content is published/updated
2. Worker extracts event type, post ID, and slug from payload
3. Worker triggers a `repository_dispatch` event on GitHub
4. GitHub Actions workflow listens for `ghost_publish` event and runs build

**Required Environment Variables (Secrets):**

| Variable | Description |
|----------|-------------|
| `GITHUB_TOKEN` | GitHub Personal Access Token with `repo` scope |

**GitHub Actions Trigger:**

The worker sends a `repository_dispatch` to `nexgenvirtual/ngvw` with:
```json
{
  "event_type": "ghost_publish",
  "client_payload": {
    "received_at": "2026-01-22T...",
    "ghost_event": "post.published",
    "post_id": "...",
    "slug": "..."
  }
}
```

### Secure Variables Storage

All sensitive credentials for Cloudflare Workers are stored as **encrypted secrets** in the Cloudflare Dashboard:

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Navigate to **Workers & Pages** → Select your worker
3. Go to **Settings** → **Variables**
4. Add variables under **Environment Variables** (select "Encrypt" for secrets)

**Never commit secrets to the repository.** The `.workers/` folder contains only the worker source code, not credentials.

### Deploying Workers

Workers are deployed via Wrangler CLI:

```bash
# Install Wrangler globally
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Deploy Zoho worker
cd .workers/zoho
wrangler deploy

# Deploy Ghost worker
cd .workers/ghost
wrangler deploy
```

Each worker directory should have a `wrangler.toml` configuration file (create if needed).

## 🖼️ Image Optimization

The `optimize-images.js` script:
- Finds all images in `public/images/`
- Generates responsive sizes (320, 640, 768, 1024, 1280, 1920px)
- Creates WebP and AVIF versions
- Outputs optimized images to `public/images/optimized/`
- Generates `image-manifest.json` for programmatic access

## 📄 Pages

### Main Routes
| Route | Page | Description |
|-------|------|-------------|
| `/` | HomePage | Landing page |
| `/about` | AboutPage | Company information |
| `/solutions` | SolutionsPage | Solutions overview |
| `/smb-solutions` | SMBSolutionsPage | SMB-focused solutions |
| `/enterprise-solutions` | EnterpriseSolutionsPage | Enterprise solutions |
| `/bpo-solutions` | BPOSolutionsPage | BPO solutions |
| `/ccaas-solutions` | CCaaSSolutionsPage | CCaaS solutions |
| `/pricing` | PricingPage | Pricing information |
| `/pricing/ccaas` | CCaaSPricingPage | CCaaS pricing |

### Blog Routes
| Route | Page | Description |
|-------|------|-------------|
| `/blog` | BlogPage | Blog listing with filtering |
| `/blog/archive` | BlogArchivePage | Complete blog archive |
| `/blog/:slug` | BlogPostPage | Individual blog post |
| `/blog/tag/:tagName` | TagArchivePage | Posts by tag |

### Other Routes
| Route | Page | Description |
|-------|------|-------------|
| `/resources` | ResourcesPage | Resources and guides |
| `/contact` | ContactPage | Contact information |
| `/style-guide` | StyleGuidePage | Design system documentation |
| `/use-cases` | UseCasesPage | Use case examples |
| `/faq` | FAQPage | Frequently asked questions |
| `/get-started` | GetStartedPage | Getting started guide |
| `/book-demo` | BookDemoPage | Demo booking |
| `/partners` | PartnerPage | Partner information |
| `/privacy-policy` | PrivacyPolicyPage | Privacy policy |
| `/terms-of-service` | TermsOfServicePage | Terms of service |
| `/terms-of-use` | TermsOfUsePage | Terms of use |
| `/cookie-policy` | CookiePolicyPage | Cookie policy |

## 🧩 Components

### UI Components (`src/components/ui/`)
- `button.jsx` - Button with variants (primary, secondary, outline, ghost)
- `input.jsx` - Form input
- `textarea.jsx` - Form textarea
- `toast.jsx` - Toast notifications
- `toaster.jsx` - Toast container
- `use-toast.js` - Toast hook

### Feature Components (`src/components/`)
- `Navigation.jsx` - Main navigation with dropdowns
- `Footer.jsx` - Site footer
- `CallToAction.jsx` - CTA sections
- `AnimatedHeroBackground.jsx` - Animated hero backgrounds
- `WaveBackground.jsx` - SVG wave animations
- `ScrollToTop.jsx` - Scroll to top button
- `LoadingSpinner.jsx` - Loading indicator

## 📊 Analytics

Google Tag Manager is configured with ID: `GTM-W3MC9PPN`

## 🔧 Configuration Files

- `vite.config.js` - Vite bundler configuration
- `tailwind.config.js` - TailwindCSS configuration
- `postcss.config.js` - PostCSS configuration
- `.storybook/` - Storybook configuration
- `eslint.config.js` - ESLint configuration

## 📞 Contact

- **Website**: https://nexgenworkplace.com
- **Email**: contact@nexgenworkplace.com
- **Sales**: sales@ngvw.io
- **Phone**: +1-561-270-0227
- **Address**: 2234 N. Federal HWY, Ste. 1034, Boca Raton, FL 33431

## 📜 License

Copyright © 2026 NexGen Virtual Workplace. All rights reserved.
