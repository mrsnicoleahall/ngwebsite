import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Check, Star, Users, Zap, Shield } from 'lucide-react';

/**
 * LANDING PAGE TEMPLATE
 *
 * This is a generic landing page template optimized for campaigns, ads, and promotions.
 *
 * To customize:
 * 1. Update the headline, subheadline, and CTA text
 * 2. Modify the features/benefits list
 * 3. Add testimonials or social proof
 * 4. Change the form fields as needed
 * 5. Update meta tags for SEO/tracking
 *
 * Common use cases:
 * - PPC campaign landing pages
 * - Product launch pages
 * - Feature-specific pages
 * - Promotional offers
 */

const LandingPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  // ============================================
  // CUSTOMIZE THESE VALUES FOR YOUR CAMPAIGN
  // ============================================

  const config = {
    // Meta
    pageTitle: 'Your Campaign Title | NexGen Virtual Workplace',
    metaDescription: 'Your compelling meta description for search engines and social sharing.',

    // Hero Section
    badge: 'LIMITED TIME OFFER',
    headline: 'Your Compelling Headline Goes Here',
    subheadline: 'A clear, benefit-focused subheadline that explains the value proposition in one or two sentences.',
    ctaPrimary: 'Get Started Now',
    ctaSecondary: 'Learn More',

    // Features/Benefits
    features: [
      { icon: Zap, title: 'Benefit One', description: 'Explain the first key benefit or feature here.' },
      { icon: Users, title: 'Benefit Two', description: 'Explain the second key benefit or feature here.' },
      { icon: Shield, title: 'Benefit Three', description: 'Explain the third key benefit or feature here.' }
    ],

    // Social Proof
    stats: [
      { value: '10,000+', label: 'Happy Customers' },
      { value: '99%', label: 'Satisfaction Rate' },
      { value: '24/7', label: 'Support Available' }
    ],

    // Testimonial
    testimonial: {
      quote: "This is where a customer testimonial would go. Make it specific and results-focused.",
      author: 'Jane Smith',
      role: 'CEO, Example Company',
      avatar: null // Add image URL if available
    },

    // Form
    formHeadline: 'Get Your Free Demo',
    formFields: ['name', 'email', 'company'],
    formCta: 'Request Demo'
  };

  return (
    <>
      <Helmet>
        <title>{config.pageTitle}</title>
        <meta name="description" content={config.metaDescription} />
        <meta name="robots" content="noindex, nofollow" /> {/* Remove for indexed pages */}
      </Helmet>

      <div className="bg-white min-h-screen font-sans">

        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-brand-primary/20" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              {/* Left: Content */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
              >
                <motion.div variants={itemVariants} className="mb-6">
                  <span className="px-4 py-2 rounded-full bg-brand-accent/20 text-brand-accent border border-brand-accent/30 text-sm font-bold uppercase tracking-widest">
                    {config.badge}
                  </span>
                </motion.div>

                <motion.h1
                  variants={itemVariants}
                  className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight"
                >
                  {config.headline}
                </motion.h1>

                <motion.p
                  variants={itemVariants}
                  className="text-xl text-slate-300 mb-8 leading-relaxed"
                >
                  {config.subheadline}
                </motion.p>

                {/* Quick Benefits */}
                <motion.ul variants={itemVariants} className="space-y-3 mb-8">
                  {['Quick benefit point one', 'Quick benefit point two', 'Quick benefit point three'].map((benefit, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-300">
                      <Check className="w-5 h-5 text-brand-primary flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </motion.ul>

                <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
                  <Link to="/book-demo">
                    <Button size="lg" className="bg-brand-accent hover:bg-orange-600 text-white h-14 px-8 text-lg rounded-xl shadow-lg shadow-brand-accent/25 transition-all hover:scale-105 border-none">
                      {config.ctaPrimary}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </motion.div>
              </motion.div>

              {/* Right: Form */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-2xl p-8 shadow-2xl"
              >
                <h3 className="text-2xl font-bold text-slate-900 mb-6">{config.formHeadline}</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Work Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition"
                      placeholder="john@company.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Company</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition"
                      placeholder="Company Name"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white h-14 text-lg rounded-xl shadow-lg">
                    {config.formCta}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </form>
                <p className="text-xs text-slate-500 mt-4 text-center">
                  By submitting, you agree to our <Link to="/privacy-policy" className="underline">Privacy Policy</Link>
                </p>
              </motion.div>

            </div>
          </div>
        </section>

        {/* Social Proof Stats */}
        <section className="py-12 bg-slate-50 border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-3 gap-8 text-center">
              {config.stats.map((stat, idx) => (
                <div key={idx}>
                  <div className="text-3xl md:text-4xl font-extrabold text-brand-primary">{stat.value}</div>
                  <div className="text-slate-600 text-sm md:text-base">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Why Choose NexGen?
              </h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Discover the benefits that set us apart from the competition.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {config.features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:border-brand-primary/30 hover:shadow-lg transition-all"
                >
                  <div className="w-14 h-14 bg-brand-primary/10 rounded-xl flex items-center justify-center mb-6">
                    <feature.icon className="w-7 h-7 text-brand-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="py-20 bg-gradient-to-br from-brand-primary/5 to-brand-accent/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <blockquote className="text-2xl md:text-3xl font-medium text-slate-900 mb-8 leading-relaxed">
              "{config.testimonial.quote}"
            </blockquote>
            <div>
              <div className="font-bold text-slate-900">{config.testimonial.author}</div>
              <div className="text-slate-600">{config.testimonial.role}</div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 bg-slate-900 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              Join thousands of teams already using NexGen to transform their workplace.
            </p>
            <Link to="/book-demo">
              <Button size="lg" className="bg-brand-accent hover:bg-orange-600 text-white h-16 px-12 text-xl rounded-full shadow-lg shadow-brand-accent/30 hover:scale-105 transition-all border-none">
                {config.ctaPrimary}
                <ArrowRight className="ml-3 h-6 w-6" />
              </Button>
            </Link>
          </div>
        </section>

      </div>
    </>
  );
};

export default LandingPage;
