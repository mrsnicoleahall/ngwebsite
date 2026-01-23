
import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import LoadingSpinner from '@/components/LoadingSpinner';
import { Helmet } from 'react-helmet';

// Lazy load page components for better performance
const HomePage = React.lazy(() => import('@/pages/HomePage'));
const AboutPage = React.lazy(() => import('@/pages/AboutPage'));
const SolutionsPage = React.lazy(() => import('@/pages/SolutionsPage'));
const SMBSolutionsPage = React.lazy(() => import('@/pages/SMBSolutionsPage'));
const EnterpriseSolutionsPage = React.lazy(() => import('@/pages/EnterpriseSolutionsPage'));
const BPOSolutionsPage = React.lazy(() => import('@/pages/BPOSolutionsPage'));
const CCaaSSolutionsPage = React.lazy(() => import('@/pages/CCaaSSolutionsPage'));
const WebexSolutionsPage = React.lazy(() => import('@/pages/WebexSolutionsPage'));
const PricingPage = React.lazy(() => import('@/pages/PricingPage'));
const CCaaSPricingPage = React.lazy(() => import('@/pages/CCaaSPricingPage'));

// Blog Components
const BlogPage = React.lazy(() => import('@/pages/BlogPage'));
const BlogPostPage = React.lazy(() => import('@/pages/BlogPostPage'));
const BlogArchivePage = React.lazy(() => import('@/pages/BlogArchivePage'));
const TagArchivePage = React.lazy(() => import('@/pages/TagArchivePage'));

const ResourcesPage = React.lazy(() => import('@/pages/ResourcesPage'));
const ContactPage = React.lazy(() => import('@/pages/ContactPage'));
const StyleGuidePage = React.lazy(() => import('@/pages/StyleGuidePage'));
const UseCasesPage = React.lazy(() => import('@/pages/UseCasesPage'));
const FAQPage = React.lazy(() => import('@/pages/FAQPage'));
const GetStartedPage = React.lazy(() => import('@/pages/GetStartedPage'));
const BookDemoPage = React.lazy(() => import('@/pages/BookDemoPage'));
const PartnerPage = React.lazy(() => import('@/pages/PartnerPage'));
const PrivacyPolicyPage = React.lazy(() => import('@/pages/PrivacyPolicyPage'));
const TermsOfServicePage = React.lazy(() => import('@/pages/TermsOfServicePage'));
const TermsOfUsePage = React.lazy(() => import('@/pages/TermsOfUsePage'));
const CookiePolicyPage = React.lazy(() => import('@/pages/CookiePolicyPage'));
const NotFoundPage = React.lazy(() => import('@/pages/NotFoundPage'));

// Landing Page Templates
const LandingPage = React.lazy(() => import('@/pages/LandingPage'));
const WebinarLandingPage = React.lazy(() => import('@/pages/WebinarLandingPage'));

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Helmet>
        {/* Base meta tags applied site-wide */}
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="bingbot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <link rel="alternate" type="application/rss+xml" title="NexGen Blog RSS" href="https://nexgenworkplace.com/rss.xml" />
        <link rel="alternate" type="application/atom+xml" title="NexGen Blog Atom" href="https://nexgenworkplace.com/atom.xml" />
      </Helmet>
      <div className="min-h-screen flex flex-col bg-slate-900 overflow-x-hidden">
        <Navigation />
        <main className="flex-grow">
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              {/* Main Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/solutions" element={<SolutionsPage />} />
              <Route path="/smb-solutions" element={<SMBSolutionsPage />} />
              <Route path="/enterprise-solutions" element={<EnterpriseSolutionsPage />} />
              <Route path="/bpo-solutions" element={<BPOSolutionsPage />} />
              <Route path="/ccaas-solutions" element={<CCaaSSolutionsPage />} />
              <Route path="/webex-solutions" element={<WebexSolutionsPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/pricing/ccaas" element={<CCaaSPricingPage />} />
              
              {/* Blog Routes */}
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/archive" element={<BlogArchivePage />} />
              <Route path="/blog/tag/:tagName" element={<TagArchivePage />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />
              
              <Route path="/resources" element={<ResourcesPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/style-guide" element={<StyleGuidePage />} />
              <Route path="/use-cases" element={<UseCasesPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/get-started" element={<GetStartedPage />} />
              <Route path="/book-demo" element={<BookDemoPage />} />
              <Route path="/partners" element={<PartnerPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-of-service" element={<TermsOfServicePage />} />
              <Route path="/terms-of-use" element={<TermsOfUsePage />} />
              <Route path="/cookie-policy" element={<CookiePolicyPage />} />

              {/* Landing Page Templates */}
              <Route path="/lp" element={<LandingPage />} />
              <Route path="/lp-webinar" element={<WebinarLandingPage />} />

              {/* 404 Route - Must be last */}
              <Route path="/404" element={<NotFoundPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <Toaster />
      </div>
    </Router>
  );
}

export default App;
