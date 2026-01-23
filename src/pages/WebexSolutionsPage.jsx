import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  Globe, Video, Users, Layout, MessageSquare,
  Settings, ArrowRight, Check, Zap, Eye,
  Building, Headphones, Monitor, Calendar
} from 'lucide-react';
import WaveBackground from '@/components/WaveBackground';

const WebexSolutionsPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const features = [
    {
      icon: Video,
      title: 'Persistent Virtual Offices',
      description: 'Turn scheduled meetings into always-on workspaces that teams can enter instantly. No more hunting for links.'
    },
    {
      icon: Layout,
      title: 'Visual Floor Layout',
      description: 'Organize teams, departments, and projects into structured virtual spaces instead of isolated meeting links.'
    },
    {
      icon: Zap,
      title: 'One-Click Room Launching',
      description: 'Start or join Webex sessions directly from the NexGen environment without hunting for links.'
    },
    {
      icon: Eye,
      title: 'Supervisor & Team Visibility',
      description: 'See who is active, available, or in meetings across the organization in real time.'
    },
    {
      icon: MessageSquare,
      title: 'Integrated Chat & Collaboration',
      description: 'Add context, team communication, and movement between rooms on top of native Webex functionality.'
    },
    {
      icon: Settings,
      title: 'Enterprise Rollout Support',
      description: 'White-glove onboarding, workspace setup, and user environment design for large deployments.'
    }
  ];

  const benefits = [
    { stat: '60%', label: 'Reduction in meeting link confusion' },
    { stat: '3x', label: 'Faster team collaboration start' },
    { stat: '45%', label: 'Improvement in meeting attendance' },
    { stat: '24/7', label: 'Always-on workspace availability' }
  ];

  return (
    <>
      <Helmet>
        <title>Webex Integration | NexGen Virtual Workplace</title>
        <meta name="description" content="Seamlessly integrate Cisco Webex with NexGen Virtual Workplace. Persistent virtual offices, visual floor layouts, and one-click room launching." />
        <meta name="keywords" content="Webex integration, Cisco Webex, virtual office, video conferencing, team collaboration, enterprise meetings" />
      </Helmet>

      <div className="bg-white min-h-screen font-sans selection:bg-brand-warm selection:text-white">

        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
          {/* Background with warm amber gradient */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900/30" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-brand-warm/20 to-amber-400/10 blur-[100px] rounded-full" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="max-w-4xl"
            >
              <motion.div variants={itemVariants} className="mb-6 inline-block">
                <span className="px-5 py-2 rounded-full bg-brand-warm/20 text-amber-300 border border-brand-warm/30 text-sm font-bold uppercase tracking-widest backdrop-blur-md">
                  Webex Integration
                </span>
              </motion.div>

              <motion.h1
                variants={itemVariants}
                className="text-5xl md:text-7xl font-extrabold text-white mb-8 leading-tight tracking-tight"
              >
                NexGen Virtual Workplace <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-warm to-amber-400">
                  for Webex
                </span>
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="text-xl md:text-2xl text-slate-300 max-w-3xl mb-10 font-light leading-relaxed"
              >
                Seamlessly integrate with Cisco Webex for enhanced video conferencing and collaboration capabilities. Transform meetings into persistent workspaces.
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
                <Link to="/book-demo">
                  <Button size="lg" className="bg-gradient-to-r from-brand-warm to-amber-400 hover:from-brand-warm/90 hover:to-amber-500 text-white h-16 px-10 text-xl rounded-xl shadow-xl shadow-brand-warm/25 transition-all hover:scale-105 border-none">
                    Book A Tour!
                    <ArrowRight className="ml-3 h-6 w-6" />
                  </Button>
                </Link>
                <Link to="/solutions">
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 h-16 px-10 text-xl rounded-xl backdrop-blur-sm">
                    View All Solutions
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Cisco Webex partnership badge */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
            <div className="flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
              <Globe className="w-5 h-5 text-amber-400" />
              <span className="text-white/80 text-sm font-medium">Powered by Cisco Webex Technology</span>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-gradient-to-r from-brand-warm to-amber-400 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {benefits.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-extrabold mb-2">{item.stat}</div>
                  <div className="text-white/80 text-sm md:text-base">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Main Features Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">
                Webex, <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-warm to-amber-400">Reimagined</span>
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Take your Webex investment further with a visual, always-on workspace layer that brings teams together.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-8 bg-white rounded-2xl border border-slate-100 shadow-lg hover:shadow-2xl hover:border-brand-warm/30 transition-all duration-300 group"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-brand-warm/10 to-amber-400/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-gradient-to-br group-hover:from-brand-warm group-hover:to-amber-400 transition-all duration-300">
                    <feature.icon className="w-7 h-7 text-brand-warm group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-24 bg-slate-50 relative overflow-hidden">
          <WaveBackground fill="#D4A574" opacity={0.05} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-warm/10 text-brand-warm border border-brand-warm/20 text-xs font-bold mb-6">
                  <Zap className="w-4 h-4" />
                  <span>How It Works</span>
                </div>
                <h2 className="text-4xl font-bold text-slate-900 mb-6">
                  From Meeting Links to <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-warm to-amber-400">Living Workspaces</span>
                </h2>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  NexGen transforms your Webex environment from a collection of scheduled meetings into a persistent, visual workspace where teams can collaborate naturally.
                </p>

                <div className="space-y-6">
                  {[
                    { step: '01', title: 'Connect Your Webex Account', desc: 'Simple OAuth integration with your existing Webex deployment.' },
                    { step: '02', title: 'Design Your Virtual Floor', desc: 'Create visual spaces for teams, projects, and departments.' },
                    { step: '03', title: 'Enter Anytime', desc: 'Team members join their virtual office with one click—Webex powers the connection.' }
                  ].map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.15 }}
                      className="flex gap-4"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-brand-warm to-amber-400 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold">
                        {item.step}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                        <p className="text-slate-600 text-sm">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="absolute -inset-4 bg-gradient-to-tr from-brand-warm to-amber-400 opacity-20 blur-2xl rounded-3xl" />
                <img
                  src="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/screenshot-at-jan-16-09-34-20-QZEpP.png"
                  alt="NexGen Webex Integration Interface"
                  className="relative rounded-2xl shadow-2xl border border-slate-200"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Use Cases Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Perfect For Every Team
              </h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Whether you're a small team or a global enterprise, NexGen + Webex scales with you.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Building,
                  title: 'Enterprise Teams',
                  desc: 'Give distributed workforces a central hub where Webex meetings become persistent offices.',
                  features: ['Department floor plans', 'Executive visibility', 'SSO integration']
                },
                {
                  icon: Headphones,
                  title: 'Support Centers',
                  desc: 'Supervisors see agent activity in real-time while agents collaborate via Webex.',
                  features: ['Agent status tracking', 'Quick huddle rooms', 'Escalation workflows']
                },
                {
                  icon: Users,
                  title: 'Hybrid Workplaces',
                  desc: 'Bridge the gap between in-office and remote employees with a unified experience.',
                  features: ['Hot desk visualization', 'Room booking', 'Presence indicators']
                }
              ].map((useCase, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-brand-warm/30 transition-all group"
                >
                  <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:shadow-md transition-shadow">
                    <useCase.icon className="w-7 h-7 text-brand-warm" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{useCase.title}</h3>
                  <p className="text-slate-600 mb-6">{useCase.desc}</p>
                  <ul className="space-y-2">
                    {useCase.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-500">
                        <Check className="w-4 h-4 text-brand-warm" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden bg-gradient-to-br from-brand-warm/10 to-amber-400/10">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-8">
                Supercharge Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-warm to-amber-400">Webex Experience</span>
              </h2>
              <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
                See how NexGen transforms your existing Webex investment into a visual, collaborative workspace.
              </p>

              <Link to="/book-demo">
                <Button size="lg" className="bg-gradient-to-r from-brand-warm to-amber-400 hover:from-brand-warm/90 hover:to-amber-500 text-white text-xl px-12 py-8 rounded-full shadow-2xl shadow-brand-warm/30 hover:scale-105 transition-transform duration-300 border-none">
                  Schedule Your Demo
                  <ArrowRight className="ml-3 h-6 w-6" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

      </div>
    </>
  );
};

export default WebexSolutionsPage;
