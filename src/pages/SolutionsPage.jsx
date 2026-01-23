
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Building2, Building, Headphones, Video, Globe, ArrowRight } from 'lucide-react';

const SolutionsPage = () => {
  const solutions = [
    {
      icon: Building2,
      title: 'Small and Medium Business Solutions',
      description: 'Perfect for small and medium-sized businesses looking to scale efficiently without the overhead of traditional workplace infrastructure.',
      features: [
        "Virtual office spaces for teams - Always-on rooms where people can drop in, collaborate, and feel present without scheduling a meeting.",
        "Instant video, voice, and chat - Start a conversation in one click, move between rooms, and keep context in-platform.",
        "Screen sharing and collaboration tools - Share screens, work through issues live, and reduce the endless 'can you see my screen?' cycle.",
        "Breakout rooms and team zones - Create spaces for departments, projects, pods, and quick side conversations.",
        "Accessibility features built in - Live closed captions and full transcriptions to support inclusive communication.",
        "Admin controls and scalable rollout - Manage users and permissions, organize teams, and scale seats as the company grows."
      ],
      color: 'from-brand-primary to-orange-400',
      link: '/smb-solutions'
    },
    {
      icon: Building,
      title: 'Enterprise Solutions',
      description: 'Comprehensive workplace infrastructure designed for large organizations with complex requirements and global teams.',
      features: [
        "Organization-wide virtual campuses - Support thousands of users across departments, regions, and global locations in one unified environment.",
        "Advanced admin and role-based permissions - Control access by team, role, and department with centralized management.",
        "High-availability performance at scale - Built to support large concurrent user volumes without degrading call quality or collaboration speed.",
        "Enterprise-grade collaboration tools - Real-time video, voice, chat, screen sharing, and breakout environments for complex workflows.",
        "Compliance-friendly communication features - Live captions, transcription, and meeting records to support accessibility and internal documentation needs.",
        "Custom deployment and onboarding support - White-glove rollout, structured onboarding, and tailored workspace configuration for large teams."
      ],
      color: 'from-brand-secondary to-blue-500',
      link: '/enterprise-solutions'
    },
    {
      icon: Headphones,
      title: 'BPO Solutions',
      description: 'Specialized solutions for Business Process Outsourcing operations requiring robust communication and management tools.',
      features: [
        "Live virtual floors for distributed agents - See teams in real time, organize agents by program or queue, and recreate the structure of a physical call center.",
        "Supervisor visibility and instant intervention - Jump into conversations, provide live support, and resolve issues without disrupting workflows.",
        "Real-time collaboration for operations teams - Enable trainers, QA teams, and supervisors to coordinate quickly across shifts and locations.",
        "Breakout rooms for training and coaching - Run onboarding sessions, coaching huddles, and side-by-side support without leaving the platform.",
        "Scalable environments for seasonal volume - Easily ramp teams up or down during peak demand without infrastructure headaches.",
        "Centralized communication platform - Replace fragmented tools with one workspace for voice, video, chat, and screen sharing."
      ],
      color: 'from-brand-tertiary to-purple-400',
      link: '/bpo-solutions'
    },
    {
      icon: Video,
      title: 'CCaaS Solutions',
      description: 'Complete contact center platform with advanced routing, analytics, and customer engagement capabilities.',
      features: [
        "Agent visibility across distributed contact centers - Monitor active teams in real time and maintain floor-level awareness without physical offices.",
        "Supervisor collaboration and live support - Enable managers to coach agents, jump into conversations, and resolve issues instantly.",
        "Breakout rooms for training and escalations - Run live training sessions, side-by-side support, and escalation handling without leaving the platform.",
        "Always-on virtual contact center environments - Create persistent spaces that mirror physical call floors for daily operations and shift handoffs.",
        "High-performance voice, video, and chat collaboration - Support agent coordination, team communication, and supervisor oversight at scale.",
        "Enterprise-grade deployment support - White-glove onboarding, environment configuration, and rollout support for large contact center operations."
      ],
      color: 'from-brand-accent to-cyan-400',
      link: '/ccaas-solutions'
    },
    {
      icon: Globe,
      title: 'NexGen Virtual Workplace Webex',
      description: 'Seamlessly integrate with Cisco Webex for enhanced video conferencing and collaboration capabilities.',
      features: [
        "Persistent virtual workspaces powered by Webex meetings - Turn scheduled meetings into always-on workspaces that teams can enter instantly.",
        "Visual floor layout for Webex environments - Organize teams, departments, and projects into structured virtual spaces instead of isolated meeting links.",
        "One-click Webex room launching - Start or join Webex sessions directly from the NexGen environment without hunting for links.",
        "Supervisor and team visibility - See who is active, available, or in meetings across the organization in real time.",
        "Integrated chat and collaboration layer - Add context, team communication, and movement between rooms on top of native Webex functionality.",
        "Enterprise rollout and configuration support - White-glove onboarding, workspace setup, and user environment design for large deployments."
      ],
      color: 'from-brand-warm to-amber-400',
      link: '/webex-solutions'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Business Solutions | Virtual Workplace Platform - NexGen</title>
        <meta name="description" content="Explore NexGen Virtual Workplace solutions for SMBs, enterprises, BPOs, and contact centers. Build real-time communication, collaboration, and culture for all teams." />
        <meta name="keywords" content="SMB solutions, enterprise workplace, BPO software, contact center platform, Webex integration, team collaboration, workplace culture" />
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
                Tailored Solutions for{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
                  Every Business
                </span>
              </h1>
              <p className="text-xl text-slate-600">
                From startups to enterprises, we have the perfect workplace solution to match your unique needs and help you grow.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Solutions Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-16">
              {solutions.map((solution, index) => {
                const Icon = solution.icon;
                const isEven = index % 2 === 0;
                
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:grid-flow-dense' : ''}`}
                  >
                    <div className={isEven ? '' : 'lg:col-start-2'}>
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${solution.color} p-0.5`}>
                          <div className="w-full h-full bg-white rounded-xl flex items-center justify-center">
                            <Icon className="h-8 w-8 text-slate-900" />
                          </div>
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900">{solution.title}</h2>
                      </div>
                      
                      <p className="text-lg text-slate-600 mb-6">
                        {solution.description}
                      </p>

                      <ul className="space-y-3 mb-8">
                        {solution.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start gap-3">
                            <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${solution.color} p-0.5 flex-shrink-0 mt-0.5`}>
                              <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                                <div className="w-2 h-2 rounded-full bg-slate-900" />
                              </div>
                            </div>
                            <span className="text-slate-600">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <Link to={solution.link}>
                        <Button className={`bg-gradient-to-r ${solution.color} text-white hover:opacity-90 transition-opacity group`}>
                          Learn More
                          <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </div>

                    <div className={isEven ? '' : 'lg:col-start-1 lg:row-start-1'}>
                      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                        <img 
                          alt={`${solution.title} workplace`} 
                          src="https://images.unsplash.com/photo-1562600484-c6ef0ffe27a2" 
                          loading="lazy"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-br ${solution.color} opacity-10`} />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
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
                Not Sure Which Solution is Right for You?
              </h2>
              <p className="text-xl text-slate-600 mb-8">
                Let our experts help you find the perfect fit for your business needs.
              </p>
              <Link to="/book-demo">
                <Button size="lg" className="bg-brand-primary hover:bg-orange-600 text-white group">
                  Schedule a Consultation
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

export default SolutionsPage;
