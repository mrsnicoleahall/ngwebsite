
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Users, Headphones as Headset, Globe, MonitorPlay, Clock, Heart, ArrowRight, X, Check, ShieldCheck, Zap, MessageSquare, LayoutGrid, Radio } from 'lucide-react';
import WaveBackground from '@/components/WaveBackground';

const BPOSolutionsPage = () => {
  // Animation variants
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

  return (
    <>
      <Helmet>
        <title>BPO Workplace Solutions | Call Center Management - NexGen</title>
        <meta name="description" content="Optimize your BPO operations with NexGen. Gain full visibility, real-time control, and enhanced agent connectivity for your contact center." />
        <meta name="keywords" content="BPO solutions, call center software, virtual floor management, agent visibility, remote call center, bpo operations" />
      </Helmet>

      <div className="bg-white min-h-screen font-sans selection:bg-brand-primary selection:text-white">
        
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1678458536113-839133647b4a" 
              alt="BPO Operations Floor" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-white/90 bg-gradient-to-t from-white via-white/80 to-white/60" />
            <div className="absolute inset-0 bg-gradient-to-br from-brand-tertiary/10 via-transparent to-purple-400/10 mix-blend-overlay" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              <motion.div variants={itemVariants} className="mb-6 inline-block">
                <span className="px-4 py-2 rounded-full bg-brand-tertiary/10 text-brand-tertiary border border-brand-tertiary/20 text-sm font-semibold backdrop-blur-md uppercase tracking-widest">
                  BPO Solutions
                </span>
              </motion.div>
              
              <motion.h1 
                variants={itemVariants}
                className="text-4xl sm:text-5xl md:text-7xl font-bold text-slate-900 mb-6 leading-tight tracking-tight"
              >
                NexGen Virtual Workplace for <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-tertiary to-purple-400">
                   BPOs
                </span>
              </motion.h1>
              
              <motion.p 
                variants={itemVariants}
                className="text-xl md:text-2xl text-slate-600 max-w-4xl mx-auto mb-10 font-light"
              >
                Full visibility, real-time control, and a workforce that actually feels connected.
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/book-demo">
                  <Button size="lg" className="bg-brand-accent hover:bg-orange-600 text-white h-14 px-8 text-lg rounded-full shadow-lg shadow-brand-accent/25 transition-all hover:scale-105 border-none">
                    Book Your Demo
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/solutions">
                  <Button size="lg" variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50 h-14 px-8 text-lg rounded-full backdrop-blur-sm">
                    View Features
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Section 2: Visibility (See your entire BPO) - Purple Gradient */}
        <section className="py-24 relative bg-gradient-to-br from-brand-tertiary to-purple-400 text-white">
          <WaveBackground className="absolute inset-0 w-full h-full" fill="#ffffff" opacity={0.05} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">See Your Entire BPO in Real Time</h2>
              <p className="text-xl text-white/90 max-w-2xl mx-auto">
                Remote work shouldn't mean flying blind. NexGen brings the visibility of the physical floor to the digital cloud.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { 
                  icon: Headset, 
                  title: 'Every Agent', 
                  desc: 'See who is on a call, who is wrapping up, and who is available instantly.',
                  color: 'text-brand-accent',
                  bg: 'bg-brand-accent/10'
                },
                { 
                  icon: Users, 
                  title: 'Every Team', 
                  desc: 'Visualize team clusters and supervisor span-of-control at a glance.',
                  color: 'text-brand-primary',
                  bg: 'bg-brand-primary/10'
                },
                { 
                  icon: ShieldCheck, 
                  title: 'Every Supervisor', 
                  desc: 'Empower floor walkers to assist agents virtually just like they would in person.',
                  color: 'text-brand-tertiary',
                  bg: 'bg-brand-tertiary/10'
                },
                { 
                  icon: Clock, 
                  title: 'Active Shifts', 
                  desc: 'Monitor shift adherence and break compliance in real-time visual layouts.',
                  color: 'text-brand-warm',
                  bg: 'bg-brand-warm/10'
                }
              ].map((card, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white text-slate-900 p-8 rounded-xl border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 group"
                >
                  <div className={`w-12 h-12 ${card.color} ${card.bg} rounded-lg flex items-center justify-center mb-6`}>
                    <card.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-primary transition-colors">{card.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{card.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Built for Call Center Reality */}
        <section className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={fadeInUp}
              className="mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-tertiary to-purple-400">Call Center Reality</span></h2>
              <p className="text-slate-600 max-w-3xl">
                Generic tools fail in high-volume environments. We built specific features for the unique pressure of BPO operations.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  icon: LayoutGrid,
                  title: 'Walk-in Team Rooms',
                  desc: 'Permanent virtual rooms where teams sit together. An agent can just speak up to ask for help, exactly like sitting in a pod.'
                },
                {
                  icon: Radio,
                  title: 'Supervisor Visibility',
                  desc: '"Walking the floor" is back. Supervisors can visually scan their team, see status indicators, and drop in to assist instantly.'
                },
                {
                  icon: MonitorPlay,
                  title: 'Multi-screen Monitoring',
                  desc: 'Share multiple screens simultaneously for complex troubleshooting or training sessions without switching contexts.'
                },
                {
                  icon: MessageSquare,
                  title: 'Recording & Transcription',
                  desc: 'Every interaction captured securely. Automated QA capabilities with searchable transcripts for compliance.'
                }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex gap-6 p-6 rounded-2xl bg-white border border-slate-200 hover:border-brand-primary/50 hover:shadow-md transition-all group"
                >
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center group-hover:bg-brand-primary/20 transition-colors">
                      <item.icon className="w-8 h-8 text-brand-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden bg-gradient-to-r from-brand-tertiary/10 to-purple-400/10">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
           <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
             <motion.div
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
             >
               <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-8">
                 Step Onto Your <br/>
                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-tertiary to-purple-400">Digital Operations Floor</span>
               </h2>
               <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
                 See the difference that true visibility makes for your bottom line.
               </p>
               
               <Link to="/book-demo">
                  <Button size="lg" className="bg-brand-accent hover:bg-orange-600 text-white text-xl px-12 py-8 rounded-full shadow-2xl shadow-brand-accent/40 hover:scale-105 transition-transform duration-300 border-none">
                    Book Your Demo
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

export default BPOSolutionsPage;
