
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Target, Eye, Award, Users } from 'lucide-react';
const AboutPage = () => {
  const values = [{
    icon: Target,
    title: 'Our Mission',
    description: 'To empower businesses of all sizes with innovative workplace solutions that drive productivity, collaboration, and growth.'
  }, {
    icon: Eye,
    title: 'Our Vision',
    description: 'To be the global leader in workspace technology, setting new standards for remote work excellence.'
  }, {
    icon: Award,
    title: 'Our Values',
    description: 'Innovation, integrity, customer success, and continuous improvement guide everything we do.'
  }, {
    icon: Users,
    title: 'Our Team',
    description: 'A diverse group of passionate professionals dedicated to revolutionizing how businesses operate remotely.'
  }];
  const stats = [{
    number: '10,000+',
    label: 'Active Users'
  }, {
    number: '500+',
    label: 'Enterprise Clients'
  }, {
    number: '99.9%',
    label: 'Uptime SLA'
  }, {
    number: '24/7',
    label: 'Support Available'
  }];
  return <>
      <Helmet>
        <title>About NexGen Virtual Workplace | Our Mission & Vision</title>
        <meta name="description" content="Discover how NexGen builds workplaces that cultivate real-time communication, community, collaboration, and culture for all work environments." />
        <meta name="keywords" content="about nexgen, virtual workplace mission, business collaboration, company values, workplace culture, team communication" />
      </Helmet>

      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 lg:py-32">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 via-transparent to-brand-secondary/5" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6
          }} className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
                About{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
                  NexGen Virtual Workplace
                </span>
              </h1>
              <p className="text-xl text-slate-600">
                We're revolutionizing the way businesses work by providing cutting-edge workplace solutions that enable seamless remote collaboration and productivity.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{
              opacity: 0,
              x: -50
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6
            }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
                  Our Story
                </h2>
                <div className="space-y-4 text-slate-600">
                  <p>
                    Founded in 2020, NexGen Virtual Workplace emerged from a simple observation: traditional workplace infrastructure was holding businesses back. We saw an opportunity to leverage cloud technology and modern communication tools to create something better.
                  </p>
                  <p>
                    Our founders, veterans of the telecommunications and software industries, combined their expertise to build a platform that would make remote work not just possible, but superior to traditional workplace setups.
                  </p>
                  <p>
                    Today, we serve thousands of businesses worldwide, from agile startups to Fortune 500 enterprises, helping them unlock the full potential of distributed teams.
                  </p>
                </div>
              </motion.div>

              <motion.div initial={{
              opacity: 0,
              x: 50
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6
            }} className="relative">
                <img alt="NexGen Virtual Workplace team collaborating on platform" src="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/brooke-cagle--uhvrvdr7pg-unsplash-DE3yQ.jpg" loading="lazy" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                What Drives Us
              </h2>
              <p className="text-xl text-slate-500 max-w-3xl mx-auto">
                Our core principles guide every decision we make
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
              const Icon = value.icon;
              return <motion.div key={index} initial={{
                opacity: 0,
                y: 20
              }} whileInView={{
                opacity: 1,
                y: 0
              }} viewport={{
                once: true
              }} transition={{
                duration: 0.6,
                delay: index * 0.1
              }} className="bg-slate-50 p-6 rounded-xl border border-slate-200 hover:border-brand-primary/40 transition-all duration-300 hover:bg-white hover:shadow-lg">
                    <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-brand-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">{value.title}</h3>
                    <p className="text-slate-600">{value.description}</p>
                  </motion.div>;
            })}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-gradient-to-br from-brand-primary/5 to-brand-secondary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => <motion.div key={index} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6,
              delay: index * 0.1
            }} className="text-center">
                  <div className="text-4xl sm:text-5xl font-bold text-brand-primary mb-2">
                    {stat.number}
                  </div>
                  <div className="text-slate-600 font-medium">{stat.label}</div>
                </motion.div>)}
            </div>
          </div>
        </section>
      </div>
    </>;
};
export default AboutPage;
