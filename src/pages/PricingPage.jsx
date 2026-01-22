
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Check, ArrowRight, Users, Zap, Shield, Globe, Lock, Crown, Sparkles, Headphones as Headset } from 'lucide-react';
import WaveBackground from '@/components/WaveBackground';
import MaxUsersPopup from '@/components/MaxUsersPopup';

const PricingPage = () => {
  const [billingCycle, setBillingCycle] = useState('annual');
  const [userCount, setUserCount] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPopupDismissed, setIsPopupDismissed] = useState(false);

  const MAX_USERS = 1000;

  // Pricing Logic
  const PRICES = {
    annual: 15,
    quarterly: 20,
    monthly: 25
  };

  const getPricePerUser = () => PRICES[billingCycle];
  
  const calculateTotal = () => {
    return getPricePerUser() * userCount;
  };

  const handleUserCountChange = (e) => {
    const val = parseInt(e.target.value);
    if (!isNaN(val) && val >= 0) {
      setUserCount(val);
      // Re-enable popup if user drops below max then goes back up, 
      // but only reset dismissal if they drop below max
      if (val < MAX_USERS) {
        setIsPopupDismissed(false);
      }
    } else if (e.target.value === '') {
      setUserCount('');
    }
  };

  const handleBlur = () => {
    if (userCount === '' || userCount < 1) setUserCount(1);
  };

  // Animation trigger on price change
  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 300);
    return () => clearTimeout(timer);
  }, [billingCycle, userCount]);

  const features = [
    "Real-time Office Visibility",
    "Unlimited Team Rooms",
    "Encrypted HD Video & Audio",
    "Screen Sharing & Whiteboarding",
    "Guest Access Management",
    "Recording & Transcription",
    "Custom Floor Plans",
    "24/7 Priority Support"
  ];

  const getPeriodLabel = () => {
    if (billingCycle === 'annual') return 'billed annually';
    if (billingCycle === 'quarterly') return 'billed quarterly';
    return 'billed monthly';
  };

  return (
    <>
      <Helmet>
        <title>Pricing Plans - NexGen Virtual Workplace</title>
        <meta name="description" content="Transparent, flexible pricing for teams of all sizes. Calculate your costs instantly and start building your virtual culture with NexGen." />
        <meta name="keywords" content="virtual workplace pricing, remote team cost, digital office plans, enterprise pricing" />
      </Helmet>

      <div className="bg-slate-50 min-h-screen relative overflow-x-hidden font-sans selection:bg-[#3FBA8F] selection:text-white">
        
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
           <WaveBackground fill="#3FBA8F" opacity={0.03} />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3FBA8F]/10 border border-[#3FBA8F]/20 text-[#3FBA8F] font-semibold text-sm mb-6 backdrop-blur-sm">
              <Sparkles className="w-4 h-4" />
              <span>Simple, Transparent Pricing</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
              One Platform.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3FBA8F] to-brand-accent">
                Any Scale.
              </span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              No hidden fees. No complicated tiers. Just complete access to the future of work.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-12 items-start mb-20">
            
            {/* Calculator Section (Left/Top) */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-7"
            >
              <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#3FBA8F] to-brand-accent" />
                
                <div className="p-8 md:p-12">
                  {/* Billing Toggle */}
                  <div className="flex flex-col sm:flex-row justify-center bg-slate-100 p-1.5 rounded-2xl mb-12 sm:inline-flex w-full sm:w-auto mx-auto">
                    {[
                      { id: 'annual', label: 'Annual', price: '$15' },
                      { id: 'quarterly', label: 'Quarterly', price: '$20' },
                      { id: 'monthly', label: 'Monthly', price: '$25' },
                    ].map((cycle) => (
                      <button
                        key={cycle.id}
                        onClick={() => setBillingCycle(cycle.id)}
                        className={`relative px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 flex-1 sm:flex-none flex flex-col items-center gap-1 ${
                          billingCycle === cycle.id
                            ? 'bg-white text-slate-900 shadow-md ring-1 ring-slate-200'
                            : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
                        }`}
                      >
                        <span className="uppercase tracking-wider text-[10px] opacity-70">{cycle.label}</span>
                        <span className={`text-lg ${billingCycle === cycle.id ? 'text-[#3FBA8F]' : ''}`}>{cycle.price}<span className="text-xs font-normal opacity-60">/mo</span></span>
                        {cycle.id === 'annual' && (
                          <span className="absolute -top-3 -right-2 bg-brand-accent text-white text-[10px] px-2 py-0.5 rounded-full shadow-sm animate-bounce">
                            BEST VALUE
                          </span>
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Calculator Inputs */}
                  <div className="space-y-8 relative">
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 relative">
                      <label className="block text-slate-700 font-semibold mb-4 flex items-center gap-2">
                        <Users className="w-5 h-5 text-[#3FBA8F]" />
                        How many users do you have?
                      </label>
                      <div className="flex items-center gap-4">
                        <Input 
                          type="number" 
                          min="1"
                          value={userCount}
                          onChange={handleUserCountChange}
                          onBlur={handleBlur}
                          className="text-3xl font-bold h-16 w-full text-center bg-white border-slate-200 focus:ring-[#3FBA8F]/40 focus:border-[#3FBA8F] rounded-xl"
                        />
                      </div>
                      <div className="mt-4">
                        <input 
                          type="range" 
                          min="1" 
                          max={MAX_USERS}
                          value={userCount || 1} 
                          onChange={handleUserCountChange}
                          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#3FBA8F]"
                        />
                      </div>

                      {/* Max Users Popup */}
                      <MaxUsersPopup 
                        isOpen={userCount >= MAX_USERS && !isPopupDismissed} 
                        maxValue={MAX_USERS}
                        onClose={() => setIsPopupDismissed(true)}
                      />
                    </div>

                    {/* Math Display */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-center text-slate-500 text-sm border-b border-slate-100 pb-2">
                        <span>Price per user ({billingCycle})</span>
                        <span className="font-mono">${getPricePerUser()}.00</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-500 text-sm border-b border-slate-100 pb-2">
                        <span>Number of users</span>
                        <span className="font-mono">× {userCount || 1}</span>
                      </div>
                      {billingCycle !== 'monthly' && (
                        <div className="flex justify-between items-center text-slate-500 text-sm border-b border-slate-100 pb-2">
                           <span>Billing duration</span>
                           <span className="font-mono">× {billingCycle === 'annual' ? '12 months' : '3 months'}</span>
                        </div>
                      )}
                    </div>

                    {/* Total */}
                    <div className="bg-[#3FBA8F]/5 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-[#3FBA8F]/10">
                       <div className="text-center md:text-left">
                         <span className="text-slate-500 font-medium block mb-1">Total Payment ({getPeriodLabel()})</span>
                         <AnimatePresence mode="wait">
                           <motion.div
                             key={calculateTotal()}
                             initial={{ opacity: 0, y: 10 }}
                             animate={{ opacity: 1, y: 0 }}
                             exit={{ opacity: 0, y: -10 }}
                             className="text-5xl font-bold text-slate-900 tracking-tight"
                           >
                             ${(calculateTotal() * (billingCycle === 'annual' ? 12 : billingCycle === 'quarterly' ? 3 : 1)).toLocaleString()}
                           </motion.div>
                         </AnimatePresence>
                         <p className="text-xs text-slate-400 mt-2">
                           Plus applicable taxes
                         </p>
                       </div>
                       
                       <Link to="/book-demo">
                         <Button size="lg" className="h-16 px-10 text-xl bg-[#3FBA8F] hover:bg-[#3FBA8F]/90 text-white shadow-xl shadow-[#3FBA8F]/20 hover:shadow-2xl hover:scale-105 transition-all duration-300 w-full md:w-auto">
                           Book a Demo
                           <ArrowRight className="ml-2 h-6 w-6" />
                         </Button>
                       </Link>
                    </div>

                  </div>
                </div>
              </div>
            </motion.div>

            {/* Features & Value (Right/Bottom) */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-5 space-y-8"
            >
               {/* Value Prop Card */}
               <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-[#3FBA8F] opacity-20 blur-3xl rounded-full transform translate-x-1/2 -translate-y-1/2" />
                 
                 <div className="relative z-10">
                   <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6 backdrop-blur-sm">
                     <Crown className="w-6 h-6 text-yellow-400" />
                   </div>
                   <h3 className="text-2xl font-bold mb-4">Enterprise Grade for Everyone</h3>
                   <p className="text-slate-300 mb-8 leading-relaxed">
                     We don't gate-keep features. Whether you're a startup of 5 or a corporation of 500, you get the full power of NexGen Virtual Workplace.
                   </p>
                   
                   <ul className="space-y-4">
                     {features.slice(0, 4).map((feature, i) => (
                       <li key={i} className="flex items-center gap-3">
                         <div className="w-5 h-5 rounded-full bg-[#3FBA8F] flex items-center justify-center flex-shrink-0">
                           <Check className="w-3 h-3 text-white" />
                         </div>
                         <span className="text-slate-200 font-medium">{feature}</span>
                       </li>
                     ))}
                   </ul>
                 </div>
               </div>

               {/* Additional Features Grid */}
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { icon: Shield, title: "Bank-Level Security", desc: "End-to-end encryption" },
                    { icon: Globe, title: "Global Access", desc: "Low-latency worldwide" },
                    { icon: Zap, title: "Instant Setup", desc: "No hardware required" },
                    { icon: Lock, title: "SSO Ready", desc: "Seamless integration" }
                  ].map((item, i) => (
                    <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-[#3FBA8F]/40 transition-colors">
                      <item.icon className="w-6 h-6 text-[#3FBA8F] mb-3" />
                      <h4 className="font-bold text-slate-900 text-sm mb-1">{item.title}</h4>
                      <p className="text-xs text-slate-500">{item.desc}</p>
                    </div>
                  ))}
               </div>
            </motion.div>

          </div>

          {/* CCaaS Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-24"
          >
            <Link to="/pricing/ccaas" className="group block relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500">
               {/* Background Gradient */}
               <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-800 to-[#3FBA8F]/90 transition-transform duration-700 group-hover:scale-105" />
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
               
               <div className="relative z-10 px-8 py-10 md:px-12 md:py-14 flex flex-col md:flex-row items-center justify-between gap-8">
                 <div className="flex-1 text-center md:text-left">
                   <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/90 text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
                     <Headset className="w-3 h-3" />
                     Specialized Solution
                   </div>
                   <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                     Are you a Contact Center As A Service (CCaaS) provider?
                   </h3>
                   <p className="text-slate-300 text-lg">
                     Click here to discover our dedicated CCaaS offering tailored to your unique needs.
                   </p>
                 </div>

                 <div className="flex-shrink-0">
                    <span className="inline-flex items-center gap-2 bg-white text-slate-900 font-bold px-8 py-4 rounded-xl shadow-lg group-hover:bg-[#3FBA8F]/10 group-hover:text-white group-hover:border group-hover:border-white/20 transition-all duration-300">
                      View CCaaS Pricing
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                 </div>
               </div>
            </Link>
          </motion.div>

          {/* FAQ Teaser / Trust Badges */}
          <div className="mt-24 pt-12 border-t border-slate-200">
            <div className="text-center">
               <p className="text-slate-500 mb-8 font-medium">Trusted by innovative teams worldwide</p>
               <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                 {/* Placeholders for logos */}
                 <div className="flex items-center gap-2 font-bold text-xl text-slate-800"><div className="w-8 h-8 bg-slate-800 rounded-md"></div>Acme Corp</div>
                 <div className="flex items-center gap-2 font-bold text-xl text-slate-800"><div className="w-8 h-8 bg-slate-800 rounded-md"></div>Global Tech</div>
                 <div className="flex items-center gap-2 font-bold text-xl text-slate-800"><div className="w-8 h-8 bg-slate-800 rounded-md"></div>Nebula Inc</div>
                 <div className="flex items-center gap-2 font-bold text-xl text-slate-800"><div className="w-8 h-8 bg-slate-800 rounded-md"></div>Future Works</div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PricingPage;
