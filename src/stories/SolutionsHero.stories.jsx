import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default {
  title: 'Patterns/SolutionsHero',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'The standard hero pattern for all Solutions pages (SMB, BPO, CCaaS, Enterprise, Webex). Features a dark overlay on background image with white text.',
      },
    },
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

/**
 * The standard Solutions Hero pattern used across all solutions pages.
 * Key features:
 * - Dark gradient overlay (slate-900/95 -> slate-900/60)
 * - White text with text-white class on section
 * - Badge pill with semi-transparent background
 * - Gradient text for emphasis
 * - Single CTA button (orange accent)
 */
export const Default = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden text-white">
    {/* Background Image with Dark Overlay */}
    <div className="absolute inset-0 z-0">
      <img
        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
        alt="Team collaborating"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/60" />
    </div>

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
      <motion.div initial="hidden" animate="visible" variants={containerVariants}>
        <motion.div variants={itemVariants} className="inline-block mb-6">
          <span className="px-5 py-2 rounded-full bg-brand-primary/20 text-brand-primary border border-brand-primary/30 text-sm font-bold uppercase tracking-widest">
            Solutions Badge
          </span>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold mb-8 leading-tight tracking-tight">
          Main Headline Here <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-orange-400">
            Gradient Emphasis
          </span>
        </motion.h1>

        <motion.p variants={itemVariants} className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-10 font-light leading-relaxed">
          Supporting description text that explains the value proposition clearly and concisely.
        </motion.p>

        <motion.div variants={itemVariants} className="flex justify-center">
          <Button size="lg" className="bg-brand-accent hover:bg-orange-600 text-white h-16 px-12 text-xl rounded-full shadow-lg shadow-brand-accent/25 hover:scale-105 transition-all duration-300 border-none">
            Book A Tour!
            <ArrowRight className="ml-3 h-6 w-6" />
          </Button>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

/**
 * BPO Solutions hero variant with purple gradient accent
 */
export const BPOVariant = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden text-white">
    <div className="absolute inset-0 z-0">
      <img
        src="https://images.unsplash.com/photo-1678458536113-839133647b4a"
        alt="BPO Operations Floor"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/60" />
    </div>

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
      <motion.div initial="hidden" animate="visible" variants={containerVariants}>
        <motion.div variants={itemVariants} className="mb-6 inline-block">
          <span className="px-5 py-2 rounded-full bg-brand-tertiary/20 text-brand-tertiary border border-brand-tertiary/30 text-sm font-bold uppercase tracking-widest">
            BPO Solutions
          </span>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold text-white mb-8 leading-tight tracking-tight">
          NexGen Virtual Workplace for <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-tertiary to-purple-400">
            BPOs
          </span>
        </motion.h1>

        <motion.p variants={itemVariants} className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-10 font-light leading-relaxed">
          Full visibility, real-time control, and a workforce that actually feels connected.
        </motion.p>

        <motion.div variants={itemVariants} className="flex justify-center">
          <Button size="lg" className="bg-brand-accent hover:bg-orange-600 text-white h-16 px-12 text-xl rounded-full shadow-lg shadow-brand-accent/25 hover:scale-105 transition-all duration-300 border-none">
            Book A Tour!
            <ArrowRight className="ml-3 h-6 w-6" />
          </Button>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

/**
 * CCaaS Solutions hero variant with teal/cyan gradient accent
 */
export const CCaaSVariant = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img
        src="https://images.unsplash.com/photo-1678458536113-839133647b4a"
        alt="Advanced CCaaS Technology"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-slate-900/60 bg-gradient-to-r from-slate-900/80 via-slate-800/50 to-brand-accent/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
    </div>

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
      <motion.div initial="hidden" animate="visible" variants={containerVariants} className="max-w-4xl">
        <motion.div variants={itemVariants} className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 bg-slate-800/80 mb-6 shadow-xl">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-cyan-400 font-bold tracking-wide uppercase text-xs">
            Contact Center Management Technology
          </span>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
          NexGen Virtual Workplace <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-cyan-400">
            CCaaS
          </span>
        </motion.h1>

        <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-100 mb-10 max-w-2xl leading-relaxed drop-shadow-sm font-medium">
          Unlock real-time KPIs, deep agent insights, and a visual command center that transforms how you manage your workforce.
        </motion.p>

        <motion.div variants={itemVariants}>
          <Button size="lg" className="bg-[#F5A25D] hover:bg-[#d98a48] text-white text-xl px-10 py-8 rounded-full shadow-lg shadow-[#F5A25D]/25 hover:scale-105 transition-all duration-300 border-none">
            Book A Demo Today!
            <ArrowRight className="ml-3 h-6 w-6" />
          </Button>
        </motion.div>
      </motion.div>
    </div>

    <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-50 to-transparent z-10" />
  </section>
);

/**
 * Guidelines for creating solutions hero sections
 */
export const Guidelines = () => (
  <div className="p-8 bg-slate-50 min-h-screen">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Solutions Hero Guidelines</h1>

      <div className="space-y-8">
        <div className="bg-white p-6 rounded-xl border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Required Elements</h2>
          <ul className="space-y-3 text-slate-600">
            <li className="flex gap-3">
              <span className="text-brand-primary font-bold">1.</span>
              <span><strong>Dark overlay gradient:</strong> <code className="bg-slate-100 px-2 py-0.5 rounded text-sm">bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/60</code></span>
            </li>
            <li className="flex gap-3">
              <span className="text-brand-primary font-bold">2.</span>
              <span><strong>Section class:</strong> <code className="bg-slate-100 px-2 py-0.5 rounded text-sm">text-white</code> on the section element</span>
            </li>
            <li className="flex gap-3">
              <span className="text-brand-primary font-bold">3.</span>
              <span><strong>Badge pill:</strong> Semi-transparent background with colored text/border matching page theme</span>
            </li>
            <li className="flex gap-3">
              <span className="text-brand-primary font-bold">4.</span>
              <span><strong>H1 styling:</strong> <code className="bg-slate-100 px-2 py-0.5 rounded text-sm">text-5xl md:text-7xl font-extrabold</code></span>
            </li>
            <li className="flex gap-3">
              <span className="text-brand-primary font-bold">5.</span>
              <span><strong>Gradient text:</strong> Use <code className="bg-slate-100 px-2 py-0.5 rounded text-sm">text-transparent bg-clip-text bg-gradient-to-r</code> for emphasis</span>
            </li>
            <li className="flex gap-3">
              <span className="text-brand-primary font-bold">6.</span>
              <span><strong>Description:</strong> <code className="bg-slate-100 px-2 py-0.5 rounded text-sm">text-slate-300</code> for readability on dark</span>
            </li>
            <li className="flex gap-3">
              <span className="text-brand-primary font-bold">7.</span>
              <span><strong>CTA button:</strong> Orange accent <code className="bg-slate-100 px-2 py-0.5 rounded text-sm">bg-brand-accent</code> with rounded-full</span>
            </li>
          </ul>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Color Themes by Page</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-slate-50">
              <h3 className="font-bold text-slate-900 mb-2">SMB Solutions</h3>
              <p className="text-sm text-slate-600">Primary green gradient: <code className="text-xs">from-brand-primary to-orange-400</code></p>
            </div>
            <div className="p-4 rounded-lg bg-slate-50">
              <h3 className="font-bold text-slate-900 mb-2">BPO Solutions</h3>
              <p className="text-sm text-slate-600">Tertiary purple gradient: <code className="text-xs">from-brand-tertiary to-purple-400</code></p>
            </div>
            <div className="p-4 rounded-lg bg-slate-50">
              <h3 className="font-bold text-slate-900 mb-2">CCaaS Solutions</h3>
              <p className="text-sm text-slate-600">Accent cyan gradient: <code className="text-xs">from-brand-accent to-cyan-400</code></p>
            </div>
            <div className="p-4 rounded-lg bg-slate-50">
              <h3 className="font-bold text-slate-900 mb-2">Enterprise Solutions</h3>
              <p className="text-sm text-slate-600">Primary green gradient: <code className="text-xs">from-brand-primary to-emerald-400</code></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
