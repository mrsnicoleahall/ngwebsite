
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { FileText, Video, Download, BookOpen, Headphones, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const ResourcesPage = () => {
  const { toast } = useToast();

  const resourceCategories = [
    {
      icon: FileText,
      title: 'Guides & eBooks',
      description: 'Comprehensive guides to help you get the most out of your virtual workplace',
      color: 'from-brand-primary to-orange-400',
      resources: [
        'Getting Started with NexGen Virtual Workplace',
        'Remote Team Management Best Practices',
        'Security & Compliance Guide',
        'Virtual Workplace ROI Calculator'
      ]
    },
    {
      icon: Video,
      title: 'Video Tutorials',
      description: 'Step-by-step video tutorials for all features',
      color: 'from-brand-accent to-cyan-400',
      resources: [
        'Platform Overview (15 min)',
        'Setting Up Your Virtual Workplace (20 min)',
        'Advanced Features Deep Dive (30 min)',
        'Integration Tutorials (25 min)'
      ]
    },
    {
      icon: BookOpen,
      title: 'Documentation',
      description: 'Detailed technical documentation and API references',
      color: 'from-brand-secondary to-blue-500',
      resources: [
        'API Documentation',
        'Developer Guide',
        'Integration Specifications',
        'Troubleshooting Guide'
      ]
    },
    {
      icon: Headphones,
      title: 'Webinars',
      description: 'Live and recorded webinars from industry experts',
      color: 'from-brand-tertiary to-purple-400',
      resources: [
        'Future of Remote Work (Recorded)',
        'Maximizing Virtual Workplace Efficiency',
        'Customer Success Stories',
        'Upcoming: Monthly Product Updates'
      ]
    },
    {
      icon: Award,
      title: 'Case Studies',
      description: 'Real-world success stories from our customers',
      color: 'from-brand-warm to-amber-400',
      resources: [
        'How Company X Reduced Costs by 40%',
        'Scaling from 10 to 1000+ Users',
        'Global Expansion Made Easy',
        'BPO Transformation Success'
      ]
    },
    {
      icon: Download,
      title: 'Templates & Tools',
      description: 'Ready-to-use templates and productivity tools',
      color: 'from-emerald-400 to-green-500',
      resources: [
        'Remote Work Policy Template',
        'Onboarding Checklist',
        'Meeting Agenda Templates',
        'Performance Review Forms'
      ]
    }
  ];

  const handleResourceClick = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <>
      <Helmet>
        <title>Resources - NexGen Virtual Workplace</title>
        <meta name="description" content="Access comprehensive resources including guides, video tutorials, documentation, webinars, case studies, and templates to maximize your virtual workplace experience." />
      </Helmet>

      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 lg:py-32">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 via-transparent to-brand-secondary/5" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-4xl mx-auto"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
                Resource{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
                  Center
                </span>
              </h1>
              <p className="text-xl text-slate-600">
                Everything you need to succeed with NexGen Virtual Workplace. From getting started guides to advanced tutorials.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Resources Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {resourceCategories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-brand-primary/40 transition-all duration-300 hover:shadow-lg"
                  >
                    <div className={`h-2 bg-gradient-to-r ${category.color}`} />
                    
                    <div className="p-6">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} p-0.5 mb-4`}>
                        <div className="w-full h-full bg-white rounded-xl flex items-center justify-center">
                          <Icon className="h-6 w-6 text-slate-700" />
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-slate-900 mb-2">
                        {category.title}
                      </h3>
                      <p className="text-slate-500 mb-6">
                        {category.description}
                      </p>

                      <ul className="space-y-3 mb-6">
                        {category.resources.map((resource, resourceIndex) => (
                          <li key={resourceIndex}>
                            <button
                              onClick={handleResourceClick}
                              className="text-sm text-slate-600 hover:text-brand-primary transition-colors flex items-start gap-2 w-full text-left group"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5 flex-shrink-0 group-hover:scale-125 transition-transform" />
                              {resource}
                            </button>
                          </li>
                        ))}
                      </ul>

                      <Button
                        onClick={handleResourceClick}
                        className={`w-full bg-gradient-to-r ${category.color} text-white hover:opacity-90 transition-opacity`}
                      >
                        Browse All
                      </Button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
                Frequently Asked Questions
              </h2>

              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    How do I access the resources?
                  </h3>
                  <p className="text-slate-600">
                    All resources are freely available to registered users. Simply click on any category above to browse and access the materials.
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    Are there live training sessions?
                  </h3>
                  <p className="text-slate-600">
                    Yes! We offer regular webinars and live training sessions. Check our webinars section for upcoming events and recorded sessions.
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    Can I request specific resources?
                  </h3>
                  <p className="text-slate-600">
                    Absolutely! We're always looking to create content that helps our users. Contact our support team with your suggestions.
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    Is technical support available?
                  </h3>
                  <p className="text-slate-600">
                    Yes, our support team is available 24/7 to help you with any questions or technical issues you may encounter.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
                Need Personalized Assistance?
              </h2>
              <p className="text-xl text-slate-600 mb-8">
                Our support team is here to help you every step of the way.
              </p>
              <Button
                size="lg"
                onClick={handleResourceClick}
                className="bg-brand-primary hover:bg-orange-600 text-white"
              >
                Contact Support
              </Button>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ResourcesPage;
