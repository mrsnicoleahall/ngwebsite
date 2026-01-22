
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

const FAQPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "Do I need to have a camera to use NexGen?",
      a: "No, a camera is not mandatory. While video enhances the collaborative experience, you can fully participate using audio only or chat functions."
    },
    {
      q: "Is there a way to set private time, for closed door meetings, or when I am busy?",
      a: "Yes! NexGen Workplace includes 'Do Not Disturb' modes and private room settings. You can lock your virtual workplace door or set your status to busy, preventing interruptions while you focus."
    },
    {
      q: "What customizations options does NexGen Workplace have?",
      a: "We offer extensive customization including branded floor plans, custom workplace layouts, logo integration, and configurable room types to match your company's structure and culture."
    },
    {
      q: "Does NexGen offer secure communications?",
      a: "Absolutely. Security is our priority. We use end-to-end encryption for video and audio, and all data is secured with enterprise-grade protocols compliant with major industry standards."
    },
    {
      q: "Do I need to download any software to use NexGen Workplace?",
      a: "NexGen is primarily web-based and accessible directly through modern browsers like Chrome, Edge, and Firefox. No heavy software downloads are required for core functionality."
    },
    {
      q: "Does NexGen Workplace allow screensharing?",
      a: "Yes, high-definition screen sharing is a core feature. You can share your entire screen, specific application windows, or browser tabs with low latency."
    },
    {
      q: "Can Floors be configured to meet our business needs?",
      a: "Yes. Whether you need an open-plan layout for agile teams, private offices for executives, or lecture halls for training, our floor plans are fully configurable."
    },
    {
      q: "Is there a limitation to the number of hours I can be logged on the platform?",
      a: "There are no time limits. Your virtual workplace is 'always on', available 24/7 for you and your global teams to access whenever needed."
    }
  ];

  const filteredFaqs = faqs.filter(faq => 
    faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
    faq.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <Helmet>
        <title>FAQ - Common Questions | NexGen Virtual Workplace</title>
        <meta name="description" content="Find answers to frequently asked questions about NexGen Workplace features, security, customization, and technical requirements." />
        <meta name="keywords" content="faq, virtual workplace questions, troubleshooting, customization options, security features" />
        <meta property="og:title" content="FAQ - NexGen Workplace" />
      </Helmet>

      <div className="bg-white min-h-screen py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h1>
            <p className="text-xl text-slate-600 mb-8">
              Everything you need to know about the NexGen Workplace platform.
            </p>
            
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search questions..."
                className="pl-10 bg-slate-50 border-slate-200 text-slate-900 w-full h-12"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-4">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden"
                >
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none hover:bg-slate-100 transition-colors"
                  >
                    <span className="text-lg font-medium text-slate-900">{faq.q}</span>
                    <ChevronDown 
                      className={`w-5 h-5 text-brand-primary transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                    />
                  </button>
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-200 pt-4 bg-white">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))
            ) : (
              <div className="text-center text-slate-500 py-12">
                No questions found matching your search.
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default FAQPage;
