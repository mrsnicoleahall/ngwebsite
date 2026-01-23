import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  ArrowRight, Calendar, Clock, User, Users,
  Video, CheckCircle, Play, Mail, Building
} from 'lucide-react';

/**
 * WEBINAR LANDING PAGE TEMPLATE
 *
 * Optimized for webinar registrations with countdown timer, speaker bios,
 * and agenda sections.
 *
 * To customize:
 * 1. Update webinar details (title, date, time, duration)
 * 2. Add speaker information and photos
 * 3. Customize the agenda/topics
 * 4. Add relevant bonuses or incentives
 * 5. Update form fields as needed
 *
 * Common use cases:
 * - Live webinar registrations
 * - On-demand webinar access
 * - Virtual event sign-ups
 * - Product demos
 */

const WebinarLandingPage = () => {
  const [isRegistered, setIsRegistered] = useState(false);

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
  // CUSTOMIZE THESE VALUES FOR YOUR WEBINAR
  // ============================================

  const config = {
    // Meta
    pageTitle: 'Free Webinar: Your Webinar Title | NexGen Virtual Workplace',
    metaDescription: 'Register for our free webinar and learn how to transform your remote workplace.',

    // Webinar Details
    webinarTitle: 'How to Transform Your Remote Team Into a High-Performance Virtual Workforce',
    webinarSubtitle: 'A 45-minute masterclass on modern workplace strategies',
    date: 'Thursday, February 15, 2024',
    time: '2:00 PM EST',
    duration: '45 minutes + Q&A',
    isLive: true, // Set to false for on-demand

    // Badge
    badge: 'FREE LIVE WEBINAR',

    // Speakers
    speakers: [
      {
        name: 'Speaker Name',
        role: 'Title, Company',
        bio: 'Brief speaker bio goes here. Highlight expertise and credentials.',
        image: null // Add image URL
      },
      {
        name: 'Speaker Two',
        role: 'Title, Company',
        bio: 'Brief speaker bio goes here. Highlight expertise and credentials.',
        image: null
      }
    ],

    // Agenda / What You'll Learn
    topics: [
      'Key learning point or topic one that attendees will discover',
      'Key learning point or topic two that attendees will discover',
      'Key learning point or topic three that attendees will discover',
      'Key learning point or topic four that attendees will discover',
      'Bonus: Special takeaway or resource for attendees'
    ],

    // Who Should Attend
    audience: [
      'Remote team managers and leaders',
      'HR and People Operations professionals',
      'IT decision makers',
      'Business owners scaling remote teams'
    ],

    // Bonuses
    bonuses: [
      { title: 'Recording Access', desc: 'Get lifetime access to the replay' },
      { title: 'Resource Guide', desc: 'Downloadable PDF with key strategies' },
      { title: 'Q&A Session', desc: 'Get your questions answered live' }
    ]
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsRegistered(true);
    // Add form submission logic here
  };

  return (
    <>
      <Helmet>
        <title>{config.pageTitle}</title>
        <meta name="description" content={config.metaDescription} />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="bg-white min-h-screen font-sans">

        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-brand-secondary to-slate-900" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-5" />
          <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-primary/10 blur-[150px] rounded-full" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">

              {/* Left: Content */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
              >
                <motion.div variants={itemVariants} className="mb-6 flex flex-wrap gap-3">
                  <span className="px-4 py-2 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    {config.badge}
                  </span>
                </motion.div>

                <motion.h1
                  variants={itemVariants}
                  className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight"
                >
                  {config.webinarTitle}
                </motion.h1>

                <motion.p
                  variants={itemVariants}
                  className="text-xl text-slate-300 mb-8"
                >
                  {config.webinarSubtitle}
                </motion.p>

                {/* Webinar Details */}
                <motion.div variants={itemVariants} className="flex flex-wrap gap-6 mb-8">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Calendar className="w-5 h-5 text-brand-primary" />
                    <span>{config.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Clock className="w-5 h-5 text-brand-primary" />
                    <span>{config.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Video className="w-5 h-5 text-brand-primary" />
                    <span>{config.duration}</span>
                  </div>
                </motion.div>

                {/* What You'll Learn */}
                <motion.div variants={itemVariants} className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Play className="w-5 h-5 text-brand-primary" />
                    What You'll Learn
                  </h3>
                  <ul className="space-y-3">
                    {config.topics.map((topic, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-300">
                        <CheckCircle className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>

              {/* Right: Registration Form */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-2xl p-8 shadow-2xl"
              >
                {!isRegistered ? (
                  <>
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">Register Now — It's Free!</h3>
                      <p className="text-slate-600">Secure your spot for this exclusive webinar</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                              type="text"
                              required
                              className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition"
                              placeholder="John"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                              type="text"
                              required
                              className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition"
                              placeholder="Smith"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Work Email</label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <input
                            type="email"
                            required
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition"
                            placeholder="john@company.com"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Company</label>
                        <div className="relative">
                          <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <input
                            type="text"
                            required
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition"
                            placeholder="Company Name"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Job Title</label>
                        <select className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition text-slate-700">
                          <option value="">Select your role...</option>
                          <option value="executive">C-Level / Executive</option>
                          <option value="director">Director / VP</option>
                          <option value="manager">Manager</option>
                          <option value="individual">Individual Contributor</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <Button type="submit" className="w-full bg-brand-accent hover:bg-orange-600 text-white h-14 text-lg rounded-xl shadow-lg shadow-brand-accent/25 transition-all hover:scale-[1.02]">
                        Save My Spot
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </form>

                    <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-500">
                      <Users className="w-4 h-4" />
                      <span>1,247 people already registered</span>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">You're Registered!</h3>
                    <p className="text-slate-600 mb-6">
                      Check your email for confirmation and calendar invite.
                    </p>
                    <div className="bg-slate-50 rounded-xl p-4 text-left">
                      <p className="text-sm text-slate-600">
                        <strong>Date:</strong> {config.date}<br />
                        <strong>Time:</strong> {config.time}<br />
                        <strong>Duration:</strong> {config.duration}
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>

            </div>
          </div>
        </section>

        {/* Speakers Section */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Meet Your Hosts</h2>
              <p className="text-slate-600">Learn from industry experts with real-world experience</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {config.speakers.map((speaker, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-20 h-20 bg-gradient-to-br from-brand-primary to-brand-accent rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-10 h-10 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{speaker.name}</h3>
                      <p className="text-brand-primary font-medium mb-3">{speaker.role}</p>
                      <p className="text-slate-600 text-sm">{speaker.bio}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Who Should Attend */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Who Should Attend?</h2>
                <p className="text-lg text-slate-600 mb-8">
                  This webinar is perfect for professionals looking to optimize their remote work strategy and team collaboration.
                </p>
                <ul className="space-y-4">
                  {config.audience.map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-brand-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-5 h-5 text-brand-primary" />
                      </div>
                      <span className="text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bonuses */}
              <div className="bg-gradient-to-br from-brand-primary/5 to-brand-accent/5 rounded-2xl p-8 border border-brand-primary/10">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">What You'll Get</h3>
                <div className="space-y-4">
                  {config.bonuses.map((bonus, i) => (
                    <div key={i} className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm">
                      <div className="w-10 h-10 bg-brand-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-5 h-5 text-brand-accent" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">{bonus.title}</h4>
                        <p className="text-sm text-slate-600">{bonus.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 bg-slate-900 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Don't Miss This Free Training
            </h2>
            <p className="text-xl text-slate-300 mb-4">
              {config.date} at {config.time}
            </p>
            <p className="text-slate-400 mb-10">
              Can't make it live? Register anyway and we'll send you the recording.
            </p>
            <a href="#top">
              <Button size="lg" className="bg-brand-accent hover:bg-orange-600 text-white h-16 px-12 text-xl rounded-full shadow-lg shadow-brand-accent/30 hover:scale-105 transition-all border-none">
                Register Now — It's Free
                <ArrowRight className="ml-3 h-6 w-6" />
              </Button>
            </a>
          </div>
        </section>

      </div>
    </>
  );
};

export default WebinarLandingPage;
