import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Users, Zap, Layers, ArrowRight, Monitor, MessageSquare, Video, Mic, Layout, Lock, Calendar, ClipboardList } from 'lucide-react';
import FrictionRemovalAnimation from '@/components/FrictionRemovalAnimation';
const SMBSolutionsPage = () => {
  // Animation variants
  const containerVariants = {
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
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };
  const features = [{
    icon: MessageSquare,
    title: "Real-Time Communication",
    description: "Instant messaging and presence indicators let you know exactly when colleagues are available for a quick chat."
  }, {
    icon: Users,
    title: "Breakout Rooms",
    description: "Create dedicated spaces for teams to huddle spontaneously, just like pulling a chair up to a desk."
  }, {
    icon: Video,
    title: "Integrated Video Meetings",
    description: "Seamless one-click video conferencing without generating external links or managing invites."
  }, {
    icon: Layout,
    title: "Interactive Floor Plans",
    description: "Visualize your entire office layout. See who is where, who is meeting, and where the action is."
  }, {
    icon: Mic,
    title: "High-Fidelity Audio",
    description: "Crystal clear voice channels with spatial audio support for natural, immersive conversations."
  }, {
    icon: Lock,
    title: "Room-Level Access",
    description: "Granular privacy controls. Lock offices for confidential 1:1s or open lounge areas for social mixing."
  }, {
    icon: ClipboardList,
    title: "Recording & Transcripts",
    description: "Never miss a detail. Automated recording and transcription for all your important meetings."
  }, {
    icon: Calendar,
    title: "Smart Scheduling",
    description: "Built-in calendar visibility that syncs with your existing tools to prevent double-booking."
  }];
  return <>
      <Helmet>
        <title>SMB Workplace Solutions | NexGen Virtual Office</title>
        <meta name="description" content="Eliminate remote work friction with a unified virtual headquarters. Scale your small business with real-time collaboration." />
      </Helmet>

      <div className="bg-white min-h-screen font-sans selection:bg-brand-primary selection:text-white">
        
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900 text-white">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 z-0" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 z-0" />
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-br from-brand-primary/20 to-orange-400/10 blur-[100px] rounded-full" />
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
            <motion.div initial="hidden" animate="visible" variants={containerVariants}>
              <motion.div variants={itemVariants} className="inline-block mb-6">
                <span className="px-5 py-2 rounded-full bg-brand-primary/20 text-brand-primary border border-brand-primary/30 text-sm font-bold uppercase tracking-widest backdrop-blur-md">
                  Small Business Solutions
                </span>
              </motion.div>
              
              <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold mb-8 leading-tight tracking-tight">
                Stop Managing Tools. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-orange-400">
                  Start Leading Your Team.
                </span>
              </motion.h1>
              
              <motion.p variants={itemVariants} className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-10 font-light leading-relaxed">
                We've all been there: The endless toggle tax. Switching between chat apps, video links, project boards, and calendars just to have a simple conversation.
              </motion.p>

              <motion.div variants={itemVariants} className="flex justify-center">
                <Link to="/book-demo">
                  <Button size="lg" className="bg-brand-accent hover:bg-orange-600 text-white h-16 px-12 text-xl rounded-full shadow-lg shadow-brand-accent/25 hover:scale-105 transition-all duration-300 border-none">
                    Book A Tour!
                    <ArrowRight className="ml-3 h-6 w-6" />
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Problem Statement Section */}
        <section className="py-24 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">
                The "Remote Work Tax" is Real.
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed">
                It’s the friction that kills momentum. It's the "Can you hear me?" checks, the "Where's the link?" hunt, and the isolation that creeps in when your team is just a list of names on a screen.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[{
              title: "Fragmented Focus",
              desc: "Constant context switching destroys deep work."
            }, {
              title: "Lost Context",
              desc: "Decisions happen in silos, leaving half the team in the dark."
            }, {
              title: "Eroding Culture",
              desc: "Spontaneity dies when every interaction must be scheduled."
            }].map((item, i) => <motion.div key={i} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              delay: i * 0.1
            }} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm">
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600">{item.desc}</p>
                </motion.div>)}
            </div>

            {/* Friction Removal Animation Component */}
            <motion.div initial={{
            opacity: 0,
            scale: 0.95
          }} whileInView={{
            opacity: 1,
            scale: 1
          }} viewport={{
            once: true
          }} className="my-16">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-slate-900">NexGen Virtual Workplace Removes the Friction</h3>
                <p className="text-slate-500">From chaos to clarity in one unified platform.</p>
              </div>
              <FrictionRemovalAnimation />
            </motion.div>
          </div>
        </section>

        {/* Solution Overview */}
        <section className="py-24 bg-slate-50 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-40" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-secondary/10 text-brand-secondary border border-brand-secondary/20 text-xs font-bold mb-6">
                  <Zap className="w-4 h-4" />
                  <span>The Unified Solution</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                  One Place for Everything.
                </h2>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  Imagine a workplace where you can see your team, walk up to them, and start talking—instantly. No links. No scheduling. Just presence.
                </p>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  NexGen isn't just another tool; it's the place where work happens. It consolidates your entire tech stack into a visual, intuitive headquarters that feels like a real office, but better.
                </p>
                
                <Link to="/book-demo">
                  <Button size="lg" className="bg-brand-primary hover:bg-brand-primary/90 text-white h-14 px-8 text-lg rounded-xl shadow-lg shadow-brand-primary/20 transition-all hover:-translate-y-1">
                    Book A Tour!
                  </Button>
                </Link>
              </div>
              
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-tr from-brand-primary to-orange-400 opacity-20 blur-2xl rounded-3xl" />
                <img src="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/2026-01-22_10-26-47-6Sdpd.png" alt="Unified Dashboard Interface" className="relative rounded-2xl shadow-2xl border border-white/50" />
              </div>
            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Built for Modern Teams</h2>
              <p className="text-xl text-slate-600">
                Everything you need to collaborate effectively, built directly into your virtual floor plan.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, idx) => <motion.div key={idx} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              delay: idx * 0.05
            }} className="p-6 bg-white rounded-xl border border-slate-100 shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 group">
                  <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-brand-primary/10 transition-colors">
                    <feature.icon className="w-6 h-6 text-slate-600 group-hover:text-brand-primary transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
                </motion.div>)}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 bg-slate-900 relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-primary/10 opacity-20" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
              Ready to unify your team?
            </h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              Join the future of work. Stop managing disparate tools and start building a cohesive culture.
            </p>
            <Link to="/book-demo">
              <Button size="lg" className="bg-brand-accent hover:bg-orange-600 text-white h-16 px-12 text-xl rounded-full shadow-2xl shadow-brand-accent/30 hover:scale-105 transition-all duration-300 border-none">
                Book A Tour!
                <ArrowRight className="ml-3 h-6 w-6" />
              </Button>
            </Link>
          </div>
        </section>

      </div>
    </>;
};
export default SMBSolutionsPage;