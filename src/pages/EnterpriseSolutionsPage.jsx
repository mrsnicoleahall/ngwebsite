
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Building, Shield, Lock, Activity, Users, 
  Map, Server, FileCheck, Globe, Eye, 
  Network, MonitorCheck, ArrowRight, X, Check,
  BarChart4, Clock, AlertTriangle, Workflow,
  LayoutTemplate, TrendingUp, DollarSign
} from 'lucide-react';
import WaveBackground from '@/components/WaveBackground';

const EnterpriseSolutionsPage = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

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

  const featuresList = [
    "Real-time video conferencing",
    "Closed captions for accessibility",
    "Record meetings & automated transcripts",
    "Send calendar invites through platform",
    "In-platform chat and whiteboard tools",
    "Individual virtual offices within floor plans",
    "Host visitors like brick-and-mortar meetings",
    "Interactive, customizable floor plans"
  ];

  return (
    <>
      <Helmet>
        <title>Enterprise Solutions | Hybrid Workforce Management Platform</title>
        <meta name="description" content="Unite your hybrid and in-office teams with custom branded interactive floor plans, real-time collaboration, and 45% productivity increase." />
        <meta name="keywords" content="enterprise solutions, hybrid workforce, team collaboration, virtual office, enterprise management, remote productivity, cost reduction" />
      </Helmet>

      <div className="bg-white min-h-screen font-sans selection:bg-brand-primary selection:text-white">
        
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1637622124152-33adfabcc923" 
              alt="Professional enterprise office environment" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/40" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="max-w-4xl"
            >
              <motion.div variants={itemVariants} className="mb-6 inline-block">
                <span className="px-4 py-2 rounded-full bg-brand-secondary/20 text-blue-400 border border-brand-secondary/30 text-sm font-bold backdrop-blur-md uppercase tracking-widest shadow-lg">
                  Enterprise Solutions
                </span>
              </motion.div>
              
              <motion.h1 
                variants={itemVariants}
                className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight drop-shadow-2xl"
              >
                Unite Your Hybrid & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-secondary to-blue-500">
                   In-Office Workforce
                </span>
              </motion.h1>
              
              <motion.p 
                variants={itemVariants}
                className="text-xl md:text-2xl text-slate-200 max-w-3xl mb-10 font-light leading-relaxed drop-shadow-md"
              >
                Customize virtual environments specifically for your remote teams, business models, and workflows. Bridge the gap between physical and digital presence.
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
                <Link to="/book-demo">
                  <Button size="lg" className="bg-gradient-to-r from-brand-secondary to-blue-500 hover:from-brand-secondary/90 hover:to-blue-600 text-white h-16 px-10 text-xl rounded-xl shadow-xl shadow-brand-secondary/25 transition-all hover:scale-105 border-none">
                    Book A Tour!
                    <ArrowRight className="ml-3 h-6 w-6" />
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Custom Floor Plan Section */}
        <section className="py-24 bg-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={containerVariants}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-brand-primary/10 rounded-xl">
                    <LayoutTemplate className="w-8 h-8 text-brand-primary" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Get A Custom Branded <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-secondary to-blue-500">Interactive Floor Plan</span></h2>
                </div>
                
                <motion.p variants={itemVariants} className="text-slate-600 text-lg mb-8 leading-relaxed">
                  Transform your digital presence with a bespoke virtual environment that mirrors your brand identity and physical office layout.
                </motion.p>

                <div className="space-y-6">
                  {[
                    { icon: Eye, title: 'See Who Is Working', desc: 'Instantly view active team members and their availability status.' },
                    { icon: Users, title: 'Meet Team Members', desc: 'Drop into offices for spontaneous collaboration and quick huddles.' },
                    { icon: Network, title: 'One-Click Communication', desc: 'Eliminate scheduling friction with instant voice and video connectivity.' }
                  ].map((item, idx) => (
                    <motion.div 
                      key={idx} 
                      variants={itemVariants} 
                      className="flex gap-4 p-4 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all duration-300"
                    >
                      <div className="bg-brand-primary/10 p-3 rounded-lg h-fit">
                        <item.icon className="w-6 h-6 text-brand-primary" />
                      </div>
                      <div>
                        <h3 className="text-slate-900 font-bold text-lg mb-1">{item.title}</h3>
                        <p className="text-slate-500">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="absolute -inset-4 bg-gradient-to-r from-brand-secondary to-blue-500 opacity-20 blur-3xl rounded-full" />
                <img 
                  src="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/screenshot-at-jan-16-09-34-20-QZEpP.png" 
                  alt="Interactive Floor Plan Interface" 
                  className="relative rounded-2xl shadow-2xl border border-slate-200 transform hover:scale-[1.02] transition-transform duration-500"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Productivity & Expenses Section */}
        <section className="py-24 bg-slate-50 relative">
          <WaveBackground fill="#3FBA8F" opacity={0.05} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid md:grid-cols-2 gap-12">
              
              {/* Productivity Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100 hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-6">Increase Team Productivity</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl font-extrabold text-green-500">45%</div>
                    <p className="text-slate-600 font-medium pt-2">Average increase in team output through reduced meeting fatigue.</p>
                  </div>
                  <div className="h-px bg-slate-100 w-full" />
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-slate-700">
                      <Check className="w-5 h-5 text-green-500" /> Real-time team status visibility
                    </li>
                    <li className="flex items-center gap-3 text-slate-700">
                      <Check className="w-5 h-5 text-green-500" /> Enhanced communication features
                    </li>
                    <li className="flex items-center gap-3 text-slate-700">
                      <Check className="w-5 h-5 text-green-500" /> Seamless workflow integration
                    </li>
                  </ul>
                </div>
              </motion.div>

              {/* Expenses Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100 hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <DollarSign className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-6">Reduce Team Expenses</h3>
                <p className="text-slate-600 mb-8 text-lg">
                  Drastically cut operational overhead while maintaining a premium work environment for your global workforce.
                </p>
                <div className="space-y-4">
                  {[
                    "Physical office leases & maintenance",
                    "Expensive video conferencing hardware",
                    "Business travel & accommodation costs",
                    "IT infrastructure overhead"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                      <div className="bg-blue-500 rounded-full p-1">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-slate-700 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* Comprehensive Features List */}
        <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-primary/10 opacity-30" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Everything You Need to Succeed</h2>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                A complete suite of tools designed for the modern enterprise.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuresList.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/10 hover:bg-white/20 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex gap-4 items-start">
                    <Check className="w-6 h-6 text-brand-primary flex-shrink-0 mt-1" />
                    <p className="font-medium text-lg">{feature}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-20 text-center">
              <Link to="/book-demo">
                <Button size="lg" className="bg-brand-accent hover:bg-orange-600 text-white h-16 px-12 text-xl rounded-full shadow-lg shadow-brand-accent/30 hover:scale-105 transition-all duration-300">
                  Book A Tour!
                  <ArrowRight className="ml-2 h-6 w-6" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default EnterpriseSolutionsPage;
