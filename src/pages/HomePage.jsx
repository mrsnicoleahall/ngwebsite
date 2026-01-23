
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Check, Sparkles, MessageSquare, MonitorPlay, Users2, Building2, Globe2, Headphones as Headset, AlertTriangle, Lightbulb } from 'lucide-react';
import AnimatedHeroBackground from '@/components/AnimatedHeroBackground';
import WaveBackground from '@/components/WaveBackground';

const HomePage = () => {
  const pillars = [{
    icon: Sparkles,
    title: 'Innovative',
    description: 'Cutting-edge technology that redefines how teams connect.'
  }, {
    icon: MessageSquare,
    title: 'Interactive',
    description: 'Tools designed for active participation, not just passive viewing.'
  }, {
    icon: MonitorPlay,
    title: 'Immersive',
    description: 'Rich environments that make you feel like you\'re really there.'
  }, {
    icon: Users2,
    title: 'Intuitive',
    description: 'Designed for ease of use, ensuring a seamless and effortless user experience for all.'
  }];
  
  const serviceTiers = [{
    title: 'Small and Medium-Sized Businesses',
    description: 'Below 1,000 Users/Seats',
    details: 'Perfect for growing startups and mid-sized agencies.',
    icon: Building2
  }, {
    title: 'Enterprise',
    description: '1,000+ Users/Seats',
    details: 'Scalable infrastructure for large multinational corporations.',
    icon: Globe2
  }, {
    title: 'BPOs',
    description: 'Contact Centers',
    details: 'Specialized solutions for high-volume customer engagement.',
    icon: Headset
  }];

  return (
    <>
      <Helmet>
        <title>Virtual Workplace Platform | Remote Team Collaboration - NexGen</title>
        <meta name="description" content="Transform your remote team with NexGen Virtual Workplace. Build culture, improve collaboration, and boost productivity with our immersive virtual office platform." />
        <meta name="keywords" content="virtual workplace, remote team collaboration, virtual office, online workspace, digital headquarters, remote culture, video conferencing alternative, remote work platform, team collaboration software" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Virtual Workplace Platform | Remote Team Collaboration - NexGen" />
        <meta property="og:description" content="We build a business communications platform designed to support real-time communication, community, collaboration, and culture across all work environments." />
        <meta property="og:url" content="https://nexgenworkplace.com" />
        <meta property="og:image" content="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/nexgenvirtualoffice1-16rGq.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="NexGen Virtual Workplace" />
        <meta property="og:locale" content="en_US" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Virtual Workplace Platform | Remote Team Collaboration - NexGen" />
        <meta name="twitter:description" content="Transform your remote team with NexGen Virtual Workplace. Build culture, improve collaboration, and boost productivity." />
        <meta name="twitter:image" content="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/nexgenvirtualoffice1-16rGq.png" />

        {/* Canonical */}
        <link rel="canonical" href="https://nexgenworkplace.com" />

        {/* JSON-LD Organization Schema */}
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "NexGen Virtual Workplace",
          "url": "https://nexgenworkplace.com",
          "logo": "https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/nexgenvirtualoffice1-16rGq.png",
          "sameAs": ["https://linkedin.com/company/nexgen-virtual-workplace", "https://twitter.com/nexgenworkplace"],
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
        })}</script>

        {/* JSON-LD WebSite Schema with SearchAction */}
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "NexGen Virtual Workplace",
          "url": "https://nexgenworkplace.com",
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://nexgenworkplace.com/blog?search={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        })}</script>

        {/* JSON-LD SoftwareApplication Schema */}
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "name": "NexGen Virtual Workplace",
          "applicationCategory": "BusinessApplication",
          "operatingSystem": "Web Browser",
          "description": "Virtual workplace platform for remote team collaboration and productivity",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "description": "Free trial available"
          }
        })}</script>
      </Helmet>

      <div className="bg-white text-slate-900">
        {/* Hero Section */}
        <section className="relative overflow-hidden min-h-[85vh] flex items-center">
          {/* Animated Background */}
          <AnimatedHeroBackground />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-80" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -50 }} 
                animate={{ opacity: 1, x: 0 }} 
                transition={{ duration: 0.6 }}
              >
                <div className="inline-block px-4 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 backdrop-blur-sm mb-6">
                   <span className="text-brand-primary font-semibold tracking-wide uppercase text-xs">Virtual Workplace Platform</span>
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                  Mandates Don't Build Culture. {' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
                    Connection Does.
                  </span>
                </h1>
                <p className="text-xl text-slate-600 mb-8 max-w-lg leading-relaxed">
                  We build a business communications platform designed to support real-time communication, community, collaboration, and culture across all work environments. Retain top talent while restoring connection without dragging everyone back to a desk.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/book-demo">
                    <Button size="lg" className="bg-brand-accent hover:bg-orange-600 text-white group border-none shadow-lg shadow-brand-accent/20 h-12 px-8 text-lg">
                      Book a Demo
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  <Link to="/solutions">
                    <Button size="lg" variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50 h-12 px-8 text-lg bg-white/50 backdrop-blur-sm">
                      Explore Solutions
                    </Button>
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative hidden lg:block overflow-hidden"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-white">
                  <img
                    alt="Modern workplace with professionals collaborating"
                    src="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/screenshot-at-jan-16-09-34-20-QZEpP.png"
                    loading="eager"
                    className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/10 to-transparent mix-blend-multiply"></div>
                </div>
                {/* Decorative blobs behind image - contained within parent */}
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl -z-10 translate-x-10 translate-y-10" />
                <div className="absolute top-0 left-0 w-64 h-64 bg-brand-accent/10 rounded-full blur-3xl -z-10 -translate-x-10 -translate-y-10" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Problem/Solution Section - Consistent Green Gradient */}
        <section className="py-24 relative overflow-hidden text-white bg-gradient-to-br from-[#3FBA8F] to-[#5fb876]">
          <WaveBackground className="absolute inset-0 w-full h-full" fill="#ffffff" opacity={0.05} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
             <div className="grid lg:grid-cols-2 gap-16">
               <motion.div 
                 initial={{ opacity: 0, y: 20 }} 
                 whileInView={{ opacity: 1, y: 0 }} 
                 viewport={{ once: true }} 
                 className="bg-black/30 backdrop-blur-md p-8 rounded-2xl border border-white/20 shadow-lg" // Changed bg-white/10 to bg-black/30 for darkening
               >
                 <div className="flex items-center gap-4 mb-6">
                   <div className="p-3 bg-red-500/20 rounded-lg">
                     <AlertTriangle className="w-8 h-8 text-red-100" />
                   </div>
                   <h2 className="text-2xl font-bold text-white">The Remote Paradox</h2>
                 </div>
                 <p className="text-white text-lg leading-relaxed mb-6"> {/* Ensured text is white */}
                   Remote work solved the commute, but created isolation. Traditional video conferencing tools were built for meetings, not for working together. They create "Zoom fatigue," transactional relationships, and invisible silos where culture goes to die.
                 </p>
                 <ul className="space-y-4">
                   {['Loss of spontaneous collaboration', 'Feeling of isolation and burnout', 'Difficulty onboarding new talent', 'Invisible workforce management'].map((item, i) => (
                     <li key={i} className="flex items-center gap-3 text-white"> {/* Ensured text is white */}
                       <span className="w-2 h-2 bg-red-300 rounded-full flex-shrink-0" />
                       {item}
                     </li>
                   ))}
                 </ul>
               </motion.div>

               <motion.div 
                 initial={{ opacity: 0, y: 20 }} 
                 whileInView={{ opacity: 1, y: 0 }} 
                 viewport={{ once: true }} 
                 transition={{ delay: 0.2 }} 
                 className="bg-white text-slate-900 p-8 rounded-2xl border border-white/20 shadow-2xl"
               >
                 <div className="flex items-center gap-4 mb-6">
                   <div className="p-3 bg-brand-primary/10 rounded-lg">
                     <Lightbulb className="w-8 h-8 text-brand-primary" />
                   </div>
                   <h2 className="text-2xl font-bold text-slate-900">The NexGen Solution</h2>
                 </div>
                 <p className="text-slate-600 text-lg leading-relaxed mb-6">
                   NexGen Virtual Workplace isn't just a meeting tool; it's a persistent digital space. We restore the "sense of place" that makes workplaces work. See your team, drop in for quick questions, and build relationships naturally—all without scheduling a single calendar invite.
                 </p>
                 <ul className="space-y-4">
                   {['Persistent "Always-on" presence', 'Natural, spontaneous interactions', 'Visual workplace floor plans', 'Unified culture and community'].map((item, i) => (
                     <li key={i} className="flex items-center gap-3 text-slate-700">
                       <Check className="w-5 h-5 text-brand-accent flex-shrink-0" />
                       {item}
                     </li>
                   ))}
                 </ul>
               </motion.div>
             </div>
          </div>
        </section>

        {/* Services & Pillars Section */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ duration: 0.6 }} 
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                We Build Workplaces That Cultivate Real-Time {' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
                  Communication, Community, Collaboration, & Culture
                </span>
                {' '}For All Work Environments
              </h2>
            </motion.div>

            {/* Four Pillars */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
              {pillars.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <motion.div 
                    key={index} 
                    initial={{ opacity: 0, y: 20 }} 
                    whileInView={{ opacity: 1, y: 0 }} 
                    viewport={{ once: true }} 
                    transition={{ duration: 0.6, delay: index * 0.1 }} 
                    className="bg-white p-6 rounded-xl border border-slate-200 text-center hover:border-brand-primary/40 hover:bg-white hover:shadow-lg transition-all duration-300 group"
                  >
                    <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-primary/20 transition-colors">
                      <Icon className="h-8 w-8 text-brand-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{pillar.title}</h3>
                    <p className="text-slate-600 text-sm">{pillar.description}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Service Tiers */}
            <div className="grid lg:grid-cols-3 gap-8 mb-16">
              {serviceTiers.map((tier, index) => {
                const Icon = tier.icon;
                return (
                  <motion.div 
                    key={index} 
                    initial={{ opacity: 0, y: 20 }} 
                    whileInView={{ opacity: 1, y: 0 }} 
                    viewport={{ once: true }} 
                    transition={{ duration: 0.6, delay: index * 0.1 }} 
                    className="bg-white p-8 rounded-xl border-l-4 border-l-brand-primary border-t border-r border-b border-slate-200 shadow-md hover:-translate-y-1 transition-transform duration-300"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-brand-primary/10 rounded-lg">
                        <Icon className="h-6 w-6 text-brand-primary" />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900">{tier.title}</h3>
                    </div>
                    <p className="text-brand-accent font-medium text-lg mb-2">{tier.description}</p>
                    <p className="text-slate-600">{tier.details}</p>
                  </motion.div>
                );
              })}
            </div>
            
            <motion.div 
              initial={{ opacity: 0 }} 
              whileInView={{ opacity: 1 }} 
              viewport={{ once: true }} 
              transition={{ delay: 0.4 }} 
              className="text-center mt-16"
            >
              <h3 className="text-2xl lg:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
                NexGen Virtual Workplace Is Not Just Another Video Conferencing Platform.
              </h3>
            </motion.div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -50 }} 
                whileInView={{ opacity: 1, x: 0 }} 
                viewport={{ once: true }} 
                transition={{ duration: 0.6 }}
              >
                <img 
                  alt="Business analytics dashboard showing workplace metrics" 
                  src="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/annie-spratt-qckxruozjrg-unsplash-rfPLX.jpg" 
                  loading="lazy" 
                  className="rounded-xl shadow-2xl border border-slate-200 bg-white" 
                />
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 50 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">Everything Your Workplace Actually Needs</h2>
                <p className="text-xl text-slate-600 mb-8">
                  NexGen Virtual Workplace is a true modern workplace, not a patchwork of video calls and chat tools layered onto outdated processes. We bring communication, collaboration, and culture into one shared environment designed for how teams work today.
                </p>
                <ul className="space-y-4">
                  {[
                    'No long-term contracts or hidden fees',
                    '24/7 customer support',
                    'Cloud-based accessibility from anywhere',
                    'Integration with popular business tools',
                    'Advanced analytics and reporting',
                    'Customizable workspace solutions'
                  ].map((benefit, index) => (
                    <motion.li 
                      key={index} 
                      initial={{ opacity: 0, x: -20 }} 
                      whileInView={{ opacity: 1, x: 0 }} 
                      viewport={{ once: true }} 
                      transition={{ duration: 0.4, delay: index * 0.1 }} 
                      className="flex items-start gap-3"
                    >
                      <div className="w-6 h-6 bg-brand-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="h-4 w-4 text-brand-primary" />
                      </div>
                      <span className="text-slate-700">{benefit}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section - Consistent Green Gradient */}
        <section className="py-24 relative overflow-hidden text-white bg-gradient-to-br from-[#3FBA8F] to-[#5fb876]">
          <WaveBackground className="absolute inset-0 w-full h-full" fill="#ffffff" opacity={0.06} />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Ready to Transform Your Business?
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Join thousands of companies already using NexGen Virtual Workplace
              </p>
              <Link to="/book-demo">
                <Button size="lg" className="bg-brand-accent hover:bg-orange-600 text-white group border-none shadow-lg shadow-brand-accent/25 h-14 px-10 text-lg">
                  Book a Demo
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;
