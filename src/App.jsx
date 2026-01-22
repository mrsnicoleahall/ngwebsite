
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

function App() {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "NexGen Virtual Workplace",
    "url": "https://nexgenworkplace.com",
    "logo": "https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/nexgenvirtualoffice1-16rGq.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1-561-270-0227",
      "contactType": "sales",
      "email": "sales@ngvw.io",
      "areaServed": "Global"
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "2234 N. Federal HWY, Ste. 1034",
      "addressLocality": "Boca Raton",
      "addressRegion": "FL",
      "postalCode": "33431",
      "addressCountry": "US"
    }
  };

  return (
    <Router>
      <ScrollToTop />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>
      <div className="min-h-screen flex flex-col bg-slate-900">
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
