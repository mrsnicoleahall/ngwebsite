
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Users, MessageSquare, Zap, Monitor, BarChart3, TrendingUp, Eye, Lock, ArrowRight, Check, Flag, MessageCircle, Star, Heart, Award, Mic, Activity, AlertTriangle, Clock, ChevronRight } from 'lucide-react';
import WaveBackground from '@/components/WaveBackground';
const CCaaSSolutionsPage = () => {
  // Animation Variants
  const fadeInUp = {
    hidden: {
      opacity: 0,
      y: 30
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };
  const staggerContainer = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };
  const scaleIn = {
    hidden: {
      opacity: 0,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5
      }
    }
  };
  return <>
      <Helmet>
        <title>CCaaS Solutions | Advanced Contact Center Software - NexGen</title>
        <meta name="description" content="Discover advanced CCaaS technology for BPOs. Features real-time KPIs, visual command center, enhanced avatar collaboration, and agent performance tracking." />
        <meta name="keywords" content="CCaaS solutions, contact center as a service, advanced contact center, bpo technology, real-time kpis, virtual command center" />
      </Helmet>

      <div className="bg-slate-50 min-h-screen font-sans selection:bg-[#3FBA8F] selection:text-white">
        
        {/* Task 1: Hero Section - Updated brightness */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img src="https://images.unsplash.com/photo-1678458536113-839133647b4a" alt="Advanced CCaaS Technology" className="w-full h-full object-cover" />
            {/* Gradient Overlay - Brightened */}
            <div className="absolute inset-0 bg-slate-900/60 bg-gradient-to-r from-slate-900/80 via-slate-800/50 to-brand-accent/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
            <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-4xl">
              <motion.div variants={fadeInUp} className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 bg-slate-800/80 mb-6 shadow-xl">
                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-cyan-400 font-bold tracking-wide uppercase text-xs">Contact Center Management Technology</span>
              </motion.div>
              
              <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
                NexGen Virtual Workplace <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-cyan-400">
                   CCaaS
                </span>
              </motion.h1>
              
              <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-semibold text-slate-100 mb-6 drop-shadow-md">
                BPO Services Feature The Most Advanced CCaaS Technology
              </motion.h2>

              <motion.p variants={fadeInUp} className="text-lg md:text-xl text-slate-100 mb-10 max-w-2xl leading-relaxed drop-shadow-sm font-medium">
                Unlock real-time KPIs, deep agent insights, and a visual command center that transforms how you manage your workforce. Move beyond simple metrics to true operational intelligence.
              </motion.p>

              <motion.div variants={fadeInUp}>
                <Link to="/book-demo">
                  {/* Updated CTA Button Color to #F5A25D */}
                  <Button size="lg" className="bg-[#F5A25D] hover:bg-[#d98a48] text-white text-xl px-10 py-8 rounded-full shadow-lg shadow-[#F5A25D]/25 hover:scale-105 transition-all duration-300 border-none">
                    Book A Demo Today!
                    <ArrowRight className="ml-3 h-6 w-6" />
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Abstract decorative elements */}
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-50 to-transparent z-10" />
        </section>

        {/* Task 2: Enhanced Avatar Functions */}
        <section className="py-24 relative overflow-hidden bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div initial="hidden" whileInView="visible" viewport={{
            once: true
          }} variants={fadeInUp} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Enhanced Avatar Functions</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Transform remote isolation into active collaboration. Our avatars aren't just pictures; they are the interface for real-time presence and instant communication.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[{
              icon: Users,
              title: 'Agent Collaboration',
              desc: 'Agents can see each other, wave, and interact just like sitting in a physical pod.'
            }, {
              icon: MessageSquare,
              title: 'Real-Time Comms',
              desc: 'Instant voice and video chat with a single click. No scheduling links required.'
            }, {
              icon: Zap,
              title: 'Instant Assistance',
              desc: 'Visual indicators show when an agent is available, busy, or needs help instantly.'
            }].map((item, idx) => <motion.div key={idx} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              delay: idx * 0.1
            }} className="bg-slate-50 p-8 rounded-2xl border border-slate-200 hover:border-[#3FBA8F]/50 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                  <div className="w-14 h-14 bg-[#3FBA8F]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#3FBA8F] transition-colors duration-300">
                    <item.icon className="w-7 h-7 text-[#3FBA8F] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600">{item.desc}</p>
                </motion.div>)}
            </div>

            <div className="text-center">
              <Link to="/book-demo">
                {/* Updated CTA Button Color to #F5A25D */}
                <Button size="lg" className="bg-[#F5A25D] hover:bg-[#d98a48] text-white font-bold px-10 py-6 rounded-full text-lg shadow-lg hover:shadow-[#F5A25D]/20 hover:scale-105 transition-all">
                  Get Started Today!
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Task 3: Real-Time KPIs (Dual State) */}
        <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/5 to-cyan-400/5"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div initial="hidden" whileInView="visible" viewport={{
            once: true
          }} variants={fadeInUp} className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Real-Time KPI's</h2>
              <p className="text-xl text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-cyan-400 font-medium">Hover Over Each Agent to Receive Real-Time KPI's and Performance Metrics</p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 mb-16">
              {/* State 1: On Target */}
              <motion.div initial={{
              opacity: 0,
              x: -30
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-green-500/25 to-emerald-600/25 rounded-2xl group-hover:from-green-500/50 group-hover:to-emerald-600/50 transition duration-500"></div>
                <div className="relative bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 h-[400px]">
                  <img src="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/ccaas-kpis-success-cyZDm.gif" alt="Agent on target" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg animate-pulse">
                    On Target
                  </div>
                  
                  {/* KPI Overlay */}
                  <div className="absolute inset-0 bg-slate-900/80 bg-slate-900/95 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center p-8">
                    <div className="text-center space-y-4 w-full">
                      <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Check className="w-8 h-8 text-green-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">Sarah Jenkins</h3>
                      <div className="grid grid-cols-2 gap-4 w-full text-left bg-slate-800/50 p-4 rounded-xl">
                        <div>
                          <p className="text-slate-400 text-xs uppercase">AHT</p>
                          <p className="text-green-400 font-mono font-bold text-xl">4:12</p>
                        </div>
                        <div>
                          <p className="text-slate-400 text-xs uppercase">CSAT</p>
                          <p className="text-green-400 font-mono font-bold text-xl">4.8/5</p>
                        </div>
                        <div>
                          <p className="text-slate-400 text-xs uppercase">Resolution</p>
                          <p className="text-green-400 font-mono font-bold text-xl">94%</p>
                        </div>
                        <div>
                          <p className="text-slate-400 text-xs uppercase">Status</p>
                          <p className="text-green-400 font-bold">Active</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-center mt-4 text-green-400 font-bold">Agent is on Target</p>
              </motion.div>

              {/* State 2: Not Meeting Expectations */}
              <motion.div initial={{
              opacity: 0,
              x: 30
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-red-500/25 to-orange-600/25 rounded-2xl group-hover:from-red-500/50 group-hover:to-orange-600/50 transition duration-500"></div>
                <div className="relative bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 h-[400px]">
                  <img src="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/ccaas-kpis-reporting-g7js3.gif" alt="Agent needing assistance" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg animate-pulse">
                    Needs Attention
                  </div>
                  
                  {/* KPI Overlay */}
                  <div className="absolute inset-0 bg-slate-900/80 bg-slate-900/95 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center p-8">
                    <div className="text-center space-y-4 w-full">
                      <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                        <AlertTriangle className="w-8 h-8 text-red-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">David Miller</h3>
                      <div className="grid grid-cols-2 gap-4 w-full text-left bg-slate-800/50 p-4 rounded-xl">
                        <div>
                          <p className="text-slate-400 text-xs uppercase">AHT</p>
                          <p className="text-red-400 font-mono font-bold text-xl">8:45</p>
                        </div>
                        <div>
                          <p className="text-slate-400 text-xs uppercase">CSAT</p>
                          <p className="text-yellow-400 font-mono font-bold text-xl">3.2/5</p>
                        </div>
                        <div>
                          <p className="text-slate-400 text-xs uppercase">Resolution</p>
                          <p className="text-red-400 font-mono font-bold text-xl">68%</p>
                        </div>
                        <div>
                          <p className="text-slate-400 text-xs uppercase">Action</p>
                          <button className="text-xs bg-red-500 hover:bg-red-600 px-2 py-1 rounded text-white transition-colors">Coach Now</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-center mt-4 text-red-400 font-bold">Agent is Not Meeting Expectations</p>
              </motion.div>
            </div>

            <div className="text-center">
              <Link to="/book-demo">
                {/* Updated CTA Button Color to #F5A25D */}
                <Button size="lg" className="bg-[#F5A25D] hover:bg-[#d98a48] text-white text-xl px-12 py-6 rounded-full shadow-lg hover:shadow-[#F5A25D]/20 hover:scale-105 transition-all">
                  Book Your Demo Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Task 4: Call Center Floor Analytics */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div initial={{
              opacity: 0,
              x: -30
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }}>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                  How Do We Effectively & Efficiently Understand Call Center Floors
                </h2>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  Through comprehensive analytics, real-time monitoring, and a fully immersive environment, NexGen Virtual Workplace CCaaS creates a "living" digital floor. We bring the visibility of a physical command center to your cloud operations.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                  {[{
                  icon: Monitor,
                  title: 'Real-time Monitoring',
                  desc: 'Live view of every agent'
                }, {
                  icon: Zap,
                  title: 'AI Analytics',
                  desc: 'Predictive performance data'
                }, {
                  icon: BarChart3,
                  title: 'Performance Tracking',
                  desc: 'Instant trend analysis'
                }, {
                  icon: Users,
                  title: 'Agent Insights',
                  desc: 'Behavioral metrics'
                }].map((feature, i) => <div key={i} className="flex gap-4 p-4 rounded-xl border border-slate-100 hover:border-[#3FBA8F]/30 hover:bg-slate-50 transition-colors">
                      <div className="flex-shrink-0">
                        <feature.icon className="w-6 h-6 text-[#3FBA8F]" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{feature.title}</h4>
                        <p className="text-slate-500 text-xs">{feature.desc}</p>
                      </div>
                    </div>)}
                </div>

                <Link to="/book-demo">
                  {/* Updated CTA Button Color to #F5A25D */}
                  <Button size="lg" className="bg-[#F5A25D] hover:bg-[#d98a48] text-white px-8 hover:scale-105 transition-all duration-300">
                    Book A Demo!
                  </Button>
                </Link>
              </motion.div>

              <motion.div initial={{
              opacity: 0,
              x: 30
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} className="relative">
                <div className="absolute inset-0 bg-[#3FBA8F]/10 rounded-3xl transform rotate-3"></div>
                <img src="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/reportingmore-899t2.png" alt="Analytics Dashboard" className="relative rounded-3xl shadow-2xl border border-slate-200 transform -rotate-2 hover:rotate-0 transition-transform duration-500" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Task 5: Command Center & Metrics Boardroom */}
        <section className="py-24 bg-slate-50 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <motion.div initial="hidden" whileInView="visible" viewport={{
            once: true
          }} variants={fadeInUp} className="text-center mb-16">
               <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Command Center & Metrics Boardroom</h2>
               <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                 Empower your supervisors with a consolidated dashboard for real-time campaign performance and data visualization. Monitor multiple metrics simultaneously without tab fatigue.
               </p>
             </motion.div>

             <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-slate-900 border border-slate-700">
               <img src="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/adminpanelccaas-TK3fe.png" alt="Command Center" className="w-full h-[500px] object-cover opacity-40" />
               
               {/* Overlay Content */}
               <div className="absolute inset-0 flex items-center justify-center p-8">
                 <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl">
                    {[{
                  icon: BarChart3,
                  title: 'Live Reports',
                  desc: 'Up-to-the-second data'
                }, {
                  icon: TrendingUp,
                  title: 'Trend Analysis',
                  desc: 'Historical comparisons'
                }, {
                  icon: Eye,
                  title: 'Supervisor View',
                  desc: 'God-mode visibility'
                }, {
                  icon: Lock,
                  title: 'Secure Access',
                  desc: 'Role-based permissions'
                }].map((card, i) => <div key={i} className="bg-white/10 bg-slate-800/80 p-6 rounded-xl border border-white/20 hover:bg-white/20 transition-all cursor-default">
                        <card.icon className="w-10 h-10 text-[#3FBA8F] mb-4" />
                        <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
                        <p className="text-slate-300 text-sm">{card.desc}</p>
                      </div>)}
                 </div>
               </div>
             </div>
          </div>
        </section>

        {/* Task 6: Agent Kudos & Times Square Ticker */}
        <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
          {/* Ticker Animation */}
          <div className="absolute top-0 w-full bg-gradient-to-r from-brand-accent to-cyan-400 py-2 overflow-hidden z-20 shadow-lg">
            <div className="animate-marquee whitespace-nowrap flex gap-12 text-slate-900 font-bold items-center">
              <span>🏆 Sarah J. just closed a huge deal!</span>
              <span>⭐ Top Performer: Michael R. (CSAT 5.0)</span>
              <span>🚀 Team Alpha reached 100% resolution rate!</span>
              <span>🎉 Happy Work Anniversary to Jessica T!</span>
              <span>🏆 Sarah J. just closed a huge deal!</span>
              <span>⭐ Top Performer: Michael R. (CSAT 5.0)</span>
              <span>🚀 Team Alpha reached 100% resolution rate!</span>
              <span>🎉 Happy Work Anniversary to Jessica T!</span>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div initial={{
              opacity: 0,
              x: -30
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }}>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 text-xs font-bold mb-6">
                  <Star className="w-4 h-4" />
                  <span>Employee Recognition System</span>
                </div>
                <h2 className="text-4xl font-bold mb-6">Agent Kudos and Times Square Ticker</h2>
                <p className="text-slate-300 text-lg mb-8">
                  Boost morale instantly. Supervisors can right-click any agent to send "Kudos," which are instantly broadcasted on the virtual workplace "Times Square" ticker for the entire company to see.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[{
                  icon: Zap,
                  label: "Instant Recognition"
                }, {
                  icon: Heart,
                  label: "Morale Boost"
                }, {
                  icon: Eye,
                  label: "Team Visibility"
                }, {
                  icon: Award,
                  label: "Performance Incentive"
                }].map((item, i) => <div key={i} className="flex items-center gap-3 bg-white/5 p-4 rounded-lg border border-white/10">
                      <item.icon className="w-5 h-5 text-[#3FBA8F]" />
                      <span className="font-medium text-sm">{item.label}</span>
                    </div>)}
                </div>
                
                <Link to="/book-demo">
                  {/* Updated CTA Button Color to #F5A25D */}
                  <Button className="bg-[#F5A25D] hover:bg-[#d98a48] text-white rounded-full px-8 py-6 text-lg hover:scale-105 transition-all duration-300">
                    Book A Demo Today!
                  </Button>
                </Link>
              </motion.div>

              <motion.div initial={{
              opacity: 0,
              x: 30
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} className="bg-slate-800 p-8 rounded-2xl border border-slate-700 relative">
                 {/* Mock UI for Right Click Context Menu */}
                 <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-2xl max-w-xs mx-auto transform rotate-[-2deg] text-slate-900 relative overflow-visible">
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-100">
                      <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                        <Users className="w-6 h-6 text-slate-400" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">Agent Name</div>
                        <div className="text-xs text-[#3FBA8F] font-medium flex items-center gap-1">
                          <span className="w-2 h-2 bg-[#3FBA8F] rounded-full animate-pulse"></span>
                          Online
                        </div>
                      </div>
                    </div>

                    {/* Menu Items */}
                    <div className="space-y-1 relative">
                      {/* Auto Shoutout */}
                      <div className="px-3 py-2 hover:bg-slate-50 rounded-lg cursor-pointer text-sm font-medium text-slate-700 hover:text-[#3FBA8F] transition-colors flex items-center gap-2 group/item">
                        <Zap className="w-4 h-4" />
                        <span>Auto Shoutout</span>
                      </div>

                      {/* Custom Shoutout with Submenu */}
                      <div className="relative group/submenu">
                        <div className="px-3 py-2 hover:bg-slate-50 rounded-lg cursor-pointer text-sm font-medium text-slate-700 hover:text-[#3FBA8F] transition-colors flex items-center justify-between w-full">
                           <div className="flex items-center gap-2">
                             <MessageSquare className="w-4 h-4" />
                             <span>Custom Shoutout</span>
                           </div>
                           <ChevronRight className="w-4 h-4 text-slate-400" />
                        </div>
                        
                        {/* Flyout Submenu */}
                        <div className="absolute left-full top-0 ml-2 w-32 bg-white rounded-lg shadow-xl border border-slate-100 py-1 opacity-0 invisible group-hover/submenu:opacity-100 group-hover/submenu:visible transition-all duration-200 transform translate-x-[-10px] group-hover/submenu:translate-x-0 z-50">
                           {['FCR', 'AHT', 'ABT', 'Survey'].map(item => <div key={item} className="px-4 py-2 text-sm text-slate-600 hover:bg-[#3FBA8F]/10 hover:text-[#3FBA8F] cursor-pointer transition-colors">
                               {item}
                             </div>)}
                        </div>
                      </div>
                    </div>
                 </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Task 7: Advanced Hand Raising */}
        <section className="py-24 bg-white relative">
          <WaveBackground fill="#3FBA8F" opacity={0.03} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Advanced Hand Raising</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Not all help requests are equal. Our system allows agents to flag urgency levels, ensuring supervisors prioritize critical issues immediately.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div initial={{
              opacity: 0,
              scale: 0.9
            }} whileInView={{
              opacity: 1,
              scale: 1
            }} viewport={{
              once: true
            }} className="bg-slate-50 p-8 rounded-3xl border border-slate-200 shadow-xl">
                <h3 className="text-lg font-bold text-slate-500 mb-6 uppercase tracking-wider">Select Urgency Level</h3>
                <div className="space-y-4">
                  {[{
                  level: 'Low Priority',
                  color: 'bg-green-500',
                  desc: 'General question, no rush.'
                }, {
                  level: 'Medium Priority',
                  color: 'bg-yellow-500',
                  desc: 'Need assistance soon.'
                }, {
                  level: 'High Priority',
                  color: 'bg-orange-500',
                  desc: 'Customer waiting, urgent.'
                }, {
                  level: 'Critical',
                  color: 'bg-red-600',
                  desc: 'Escalation required immediately.'
                }].map((item, i) => <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:scale-102 transition-transform cursor-pointer">
                      <div className={`w-4 h-full rounded-full self-stretch ${item.color}`}></div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                           <span className="font-bold text-slate-900">{item.level}</span>
                           <div className={`w-3 h-3 rounded-full ${item.color} animate-pulse`}></div>
                        </div>
                        <p className="text-xs text-slate-500">{item.desc}</p>
                      </div>
                    </div>)}
                </div>
              </motion.div>

              <div className="space-y-6">
                {[{
                title: "Supervisor Visibility",
                desc: "Supervisors see a prioritized queue, not just a random list of raised hands."
              }, {
                title: "Smart Routing",
                desc: "Critical flags can alert multiple floor managers simultaneously."
              }, {
                title: "Resolution Tracking",
                desc: "Track how long agents wait for help based on urgency level."
              }].map((feat, i) => <motion.div key={i} initial={{
                opacity: 0,
                x: 20
              }} whileInView={{
                opacity: 1,
                x: 0
              }} viewport={{
                once: true
              }} transition={{
                delay: i * 0.2
              }} className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#3FBA8F]/10 flex items-center justify-center flex-shrink-0">
                      <Check className="w-6 h-6 text-[#3FBA8F]" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">{feat.title}</h4>
                      <p className="text-slate-600">{feat.desc}</p>
                    </div>
                  </motion.div>)}
              </div>
            </div>
          </div>
        </section>

        {/* Task 8: Closing/CTA Section */}
        <section className="py-24 relative overflow-hidden bg-gradient-to-br from-orange-50 to-cyan-50 text-slate-900">
          <WaveBackground fill="#3FBA8F" opacity={0.1} />
          
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <motion.div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }}>
              <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight text-slate-900">
                Don't Miss Out On Leaving Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-cyan-400">CCaaS Competition In The Dust</span>
              </h2>
              <p className="text-xl text-slate-700 mb-12 max-w-3xl mx-auto leading-relaxed">
                Stop relying on manual reporting and yesterday's data. Transform your operations with real-time visibility, enhance agent performance instantly, and drive ROI that traditional tools can't match.
              </p>
              
              <Link to="/book-demo">
                 <motion.div whileHover={{
                scale: 1.05
              }} whileTap={{
                scale: 0.95
              }}>
                   {/* Updated CTA Button Color to #F5A25D */}
                   <Button size="lg" className="bg-[#F5A25D] hover:bg-[#d98a48] text-white text-xl px-12 py-8 rounded-full shadow-2xl shadow-[#F5A25D]/40 border-none">
                     Schedule your personalized demo
                     <ArrowRight className="ml-3 h-6 w-6" />
                   </Button>
                 </motion.div>
              </Link>
            </motion.div>
          </div>
        </section>

      </div>
      
      {/* CSS for marquee animation */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </>;
};
export default CCaaSSolutionsPage;
