
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Gavel, School, Stethoscope, Video, MessageSquare, Layout, ShieldCheck, ArrowRight, Users, Lock, Monitor, Check } from 'lucide-react';

const UseCasesPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <>
      <Helmet>
        <title>Industry Use Cases | NexGen Virtual Workplace</title>
        <meta name="description" content="See how NexGen Virtual Workplace transforms industries including Legal, Education, and Healthcare with tailored communication and collaboration solutions." />
        <meta name="keywords" content="virtual workplace legal, education platform, telehealth workplace, healthcare collaboration, legal technology" />
        <meta property="og:title" content="Industry Use Cases | NexGen Virtual Workplace" />
        <meta property="og:description" content="Tailored virtual workplace solutions for Legal, Education, and Healthcare sectors." />
      </Helmet>

      <div className="bg-white min-h-screen">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 via-transparent to-brand-secondary/5" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div initial="hidden" animate="visible" variants={containerVariants}>
              <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
                Industry <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">Use Cases</span>
              </motion.h1>
              <motion.p variants={itemVariants} className="text-xl text-slate-600 max-w-3xl mx-auto mb-10">
                NexGen Virtual Workplace adapts to the unique workflows and compliance needs of specialized industries.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Legal System */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex-1"
              >
                <div className="p-3 bg-brand-secondary/10 rounded-lg inline-block mb-4">
                  <Gavel className="w-10 h-10 text-brand-secondary" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Legal System</h2>
                <p className="text-slate-600 mb-8">
                  Secure, confidential environments for depositions, client meetings, and firm collaboration.
                </p>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <Lock className="w-6 h-6 text-brand-secondary flex-shrink-0" />
                    <div>
                      <h3 className="text-slate-900 font-bold mb-1">Encrypted Video Conferencing</h3>
                      <p className="text-slate-500 text-sm">End-to-end encryption ensures attorney-client privilege is never compromised during remote consultations.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Users className="w-6 h-6 text-brand-secondary flex-shrink-0" />
                    <div>
                      <h3 className="text-slate-900 font-bold mb-1">Virtual Legal Assistant</h3>
                      <p className="text-slate-500 text-sm">Automated scheduling, document retrieval, and meeting prep integrated directly into the workspace.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex-1 flex justify-center items-center" // Added flex for centering, if needed
              >
                {/* Replaced decorative box with the image */}
                <img 
                  src="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/c2a96047023f5e829e53ca73671ce405.webp" 
                  alt="Law library with busts and bookshelves" 
                  className="w-full h-auto max-w-lg rounded-xl shadow-xl border border-slate-200 object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex-1"
              >
                <div className="p-3 bg-brand-primary/10 rounded-lg inline-block mb-4">
                  <School className="w-10 h-10 text-brand-primary" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Education</h2>
                <p className="text-slate-600 mb-8">
                  Immersive learning environments that go beyond flat video lectures.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3 text-slate-600">
                    <Check className="w-5 h-5 text-brand-primary" />
                    Lecture Halls & Interactive Classrooms
                  </li>
                  <li className="flex items-center gap-3 text-slate-600">
                    <Check className="w-5 h-5 text-brand-primary" />
                    Breakout Rooms for Group Projects
                  </li>
                  <li className="flex items-center gap-3 text-slate-600">
                    <Check className="w-5 h-5 text-brand-primary" />
                    Virtual Campus for Social Interaction
                  </li>
                  <li className="flex items-center gap-3 text-slate-600">
                    <Check className="w-5 h-5 text-brand-primary" />
                    Administrative & Faculty Offices
                  </li>
                </ul>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex-1"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
                  <img 
                    src="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/2b15a5d4ce32167d5c143177f45613e4.webp" 
                    alt="Healthcare professional on a video call" 
                    className="w-full h-full object-cover"
                  />
                  {/* Removed the absolute overlay and span as per user request (it was for 'LIVE SESSION' on the old image) */}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Medical & Health Care */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="p-3 bg-brand-accent/10 rounded-lg inline-block mb-4">
                <Stethoscope className="w-10 h-10 text-brand-accent" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Medical & Health Care</h2>
              <p className="text-xl text-slate-600">HIPAA-compliant virtual clinics and administrative hubs.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Layout, title: 'Interactive Floor Plan', desc: 'Navigate virtual clinics intuitively.' },
                { icon: Monitor, title: 'Real-Time Comms', desc: 'Instant collaboration for care teams.' },
                { icon: ShieldCheck, title: 'Encrypted Video', desc: 'Secure patient consultations.' },
                { icon: Users, title: 'Guest Management', desc: 'Seamless patient check-in experience.' },
                { icon: Video, title: 'Tool Integration', desc: 'Connects with EHR systems.' },
                { icon: MessageSquare, title: 'In-Platform Chat', desc: 'Secure messaging for staff.' }
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white p-6 rounded-xl border border-slate-200 hover:border-brand-accent/40 shadow-sm hover:shadow-md transition-all"
                >
                  <feature.icon className="w-8 h-8 text-brand-accent mb-4" />
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-600">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-r from-brand-accent/10 to-brand-secondary/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Tailored to Your Industry</h2>
            <p className="text-xl text-slate-600 mb-8">
              See how NexGen Virtual Workplace can be customized for your specific sector.
            </p>
            <Link to="/book-demo">
              <Button size="lg" className="bg-brand-primary hover:bg-orange-600 text-white shadow-lg shadow-brand-primary/20">
                Book Your Demo
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
};

export default UseCasesPage;
