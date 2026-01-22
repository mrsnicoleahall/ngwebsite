
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Check, ArrowRight, Play, Users, Briefcase, Building } from 'lucide-react';

const PartnerPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const partnershipTypes = [
    {
      title: "Earn commissions as a NexGen virtual office affiliate partner",
      description: "Earn 1% on all closed deals referred by you. If you bring the lead to a demo, you earn 2%!",
      buttonText: "Become An Affiliate!",
      buttonLink: "https://dash.partnerstack.com/application?company=nexgentechnologiesllc&group=affiliates",
      isExternal: true,
      icon: Users,
      color: "bg-blue-500"
    },
    {
      title: "Independent Sales Agent (ISA) partnership with NexGen Virtual Office",
      description: "Earn between 8% and 15% on closed deals. This program is for serious sales professionals ready to grow with us.",
      buttonText: "Join Our ISA Program",
      buttonLink: "https://dash.partnerstack.com/application?company=nexgentechnologiesllc&group=standardisa",
      isExternal: true,
      icon: Briefcase,
      color: "bg-green-600" 
    },
    {
      title: "Authorized reseller of NexGen hybrid workplace and virtual office software",
      description: "We are available via TD SYNNEX. Leverage your existing distribution channels to sell NexGen solutions.",
      buttonText: "Sign into the TD SYNNEX Marketplace",
      buttonLink: "https://ec.synnex.com/ecx/?appName=stellr-reseller-portal&callbackurl=https%3A%2F%2Fec.synnex.com%2Fstellr-reseller-portal%2Fdynamic%2Fmarketplace%2Fhome%3FmarketKey%3DNexGen",
      isExternal: true,
      icon: Building,
      color: "bg-purple-600"
    }
  ];

  const comparisonHeaders = [
    "Track Leads, Deals & Performance Status",
    "Partnership Portal Access",
    "Marketing Resources",
    "Access to Product & Service Training",
    "Certification Program",
    "Free NexGen Virtual Office Subscription (up to 10 offices)",
    "Participate in Sales Cycle",
    "Have 10 Sub Agents",
    "Earn Commission"
  ];

  const comparisonRows = [
    {
      type: "Client Referrals",
      checks: [false, false, false, false, false, false, false, false, true]
    },
    {
      type: "Affiliates",
      checks: [true, true, true, true, false, false, false, false, true]
    },
    {
      type: "Independent Sales Agents (ISAs)",
      checks: [true, true, true, true, true, true, true, false, true]
    },
    {
      type: "Master ISA",
      checks: [true, true, true, true, true, true, true, true, true]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Become A Partner | NexGen Affiliate & Reseller Programs</title>
        <meta name="description" content="Join the NexGen Partner Program as an Affiliate, ISA, or Reseller. Earn commissions, access marketing resources, and grow your business with our virtual workplace solutions." />
        <meta name="keywords" content="nexgen partner program, affiliate marketing, reseller program, independent sales agent, software partnership" />
      </Helmet>

      <div className="bg-white min-h-screen">
        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1566304660263-c15041ac11c0" 
              alt="Partners collaborating" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-slate-900/70 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900/90" />
          </div>

          <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                Become A <span className="text-brand-primary">NexGen</span> Partner
              </h1>
              <p className="text-xl sm:text-2xl text-slate-200 font-light tracking-wide uppercase">
                ISA | Affiliate | Reseller
              </p>
              <div className="mt-10">
                <Link to="/book-demo">
                  <Button size="lg" className="bg-brand-primary hover:bg-brand-primary/90 text-white text-lg h-14 px-8 rounded-full shadow-lg shadow-brand-primary/25">
                    Start Your Journey
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Introduction & Video Section */}
        <section className="py-20 lg:py-28 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="text-center max-w-3xl mx-auto mb-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
            >
              <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Choose the Partnership That Fits You
              </motion.h2>
              <motion.p variants={itemVariants} className="text-lg text-slate-600 leading-relaxed">
                Whether you're looking for simple referral commissions or a deep sales integration, we have a program designed for your success. Watch the video below to learn more about our ecosystem.
              </motion.p>
            </motion.div>

            <motion.div 
              className="max-w-4xl mx-auto relative rounded-2xl overflow-hidden shadow-2xl bg-slate-900 aspect-video group cursor-pointer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Placeholder for Video */}
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-900">
                <div className="text-center">
                  <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 border border-white/20">
                    <Play className="h-8 w-8 text-white fill-white ml-1" />
                  </div>
                  <h3 className="text-white font-medium text-lg">Partner Program Overview</h3>
                  <p className="text-slate-400 text-sm mt-1">Duration: 4:36</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Partnership Cards */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="grid md:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {partnershipTypes.map((card, index) => {
                const Icon = card.icon;
                return (
                  <motion.div 
                    key={index}
                    variants={itemVariants}
                    className="flex flex-col bg-white rounded-2xl border border-slate-100 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-8 h-full relative overflow-hidden group"
                  >
                    <div className={`absolute top-0 left-0 w-full h-2 ${card.color}`} />
                    <div className="mb-6">
                      <div className={`w-14 h-14 ${card.color} bg-opacity-10 rounded-xl flex items-center justify-center mb-6`}>
                        <Icon className={`h-7 w-7 ${card.color.replace('bg-', 'text-')}`} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-4 min-h-[56px]">{card.title}</h3>
                      <p className="text-slate-600 mb-8">{card.description}</p>
                    </div>
                    <div className="mt-auto">
                      {card.isExternal ? (
                        <a href={card.buttonLink} target="_blank" rel="noopener noreferrer" className="w-full block">
                          <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white">
                            {card.buttonText}
                          </Button>
                        </a>
                      ) : (
                        <Link to={card.buttonLink} className="w-full block">
                          <Button className={`w-full text-white ${card.color.replace('bg-', 'bg-').replace('text-', '')} hover:opacity-90`}>
                            {card.buttonText}
                          </Button>
                        </Link>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-full px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Nexgen Partnerships</h2>
              <p className="text-slate-600">Compare program benefits and find your fit</p>
            </motion.div>

            <motion.div 
              className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1200px]">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="py-6 px-4 text-left font-bold w-48 text-sm uppercase tracking-wider sticky left-0 bg-slate-900 z-10 shadow-lg">
                        Types of Partnerships
                      </th>
                      {comparisonHeaders.map((header, index) => (
                        <th key={index} className="py-6 px-4 text-center font-semibold text-xs uppercase tracking-wider w-32 align-middle">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {comparisonRows.map((row, index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                        <td className="py-4 px-4 font-bold text-slate-900 bg-inherit sticky left-0 z-10 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                          {row.type}
                        </td>
                        {row.checks.map((isChecked, i) => (
                          <td key={i} className="py-4 px-4 text-center align-middle">
                            {isChecked ? (
                              <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-100 text-green-600">
                                <Check className="w-5 h-5" strokeWidth={3} />
                              </div>
                            ) : (
                              <span className="block w-4 h-1 bg-slate-200 mx-auto rounded-full opacity-50"></span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Leadership Contact Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1681949103006-70066fb25dfe')] bg-cover bg-center opacity-10 mix-blend-overlay" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Would You Like to Speak Directly With Our Partner Leadership Team?
                </h2>
                <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                  Our leadership team is dedicated to building strong, lasting partnerships. Reach out to discuss how we can grow together.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <a href="mailto:partners@ngvw.io">
                    <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 h-14 px-8 text-lg font-semibold">
                      Email Leadership Team
                    </Button>
                  </a>
                  <Link to="/book-demo">
                    <Button 
                      size="lg" 
                      className="bg-brand-primary text-white hover:bg-brand-primary/90 h-14 px-8 text-lg font-semibold border-2 border-brand-primary"
                    >
                      Schedule a Call
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default PartnerPage;
