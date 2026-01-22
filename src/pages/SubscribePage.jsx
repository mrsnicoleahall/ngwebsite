
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Building2, CreditCard, ShieldCheck, Users, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { Link, useSearchParams } from 'react-router-dom';

const SubscribePage = () => {
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  
  const tiers = {
    Monthly: { price: 25, label: 'Monthly', billing: 'billed monthly' },
    Quarterly: { price: 20, label: 'Quarterly', billing: 'billed quarterly' },
    Yearly: { price: 15, label: 'Yearly', billing: 'billed annually' }
  };

  // Validate initial tier from URL, fallback to 'Yearly' if invalid or missing
  const getValidTier = (tierName) => {
    return tiers[tierName] ? tierName : 'Yearly';
  };

  const initialTier = getValidTier(searchParams.get('tier'));

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    employees: 10,
    tier: initialTier
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const tierParam = searchParams.get('tier');
    if (tierParam) {
      setFormData(prev => ({ ...prev, tier: getValidTier(tierParam) }));
    }
  }, [searchParams]);

  const calculateTotal = () => {
    // Defensive check: ensure tier exists, default to Yearly if somehow invalid state
    const currentTierData = tiers[formData.tier] || tiers['Yearly'];
    const pricePerUser = currentTierData.price;
    const users = formData.employees;
    
    let multiplier = 1;
    if (formData.tier === 'Quarterly') multiplier = 3;
    if (formData.tier === 'Yearly') multiplier = 12;

    return (pricePerUser * users * multiplier).toLocaleString();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEmployeeChange = (e) => {
    setFormData(prev => ({
      ...prev,
      employees: parseInt(e.target.value) || 1 // Ensure at least 1
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    if (!formData.name || !formData.email || !formData.company) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Subscription Request Received!",
        description: `Welcome aboard, ${formData.name}! We're setting up your ${formData.tier} plan for ${formData.employees} users.`,
        variant: "default",
      });
      // Here you would typically redirect to a payment processor or confirmation page
    }, 1500);
  };

  // Helper to safely get current tier data
  const currentTierData = tiers[formData.tier] || tiers['Yearly'];

  return (
    <>
      <Helmet>
        <title>Subscribe - NexGen Workplace</title>
        <meta name="description" content="Subscribe to NexGen Workplace. Choose your plan and start building your custom virtual workplace today." />
      </Helmet>

      <div className="bg-slate-900 min-h-screen py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold text-white mb-4"
            >
              Start Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-green-400">Transformation</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-400"
            >
              Manage Your Entire Workforce. Build Your Ultimate Custom Virtual Workplace Today!
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Plan Selection */}
              <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-teal-400" /> Select Your Plan
                </h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {Object.keys(tiers).map((tierKey) => (
                    <div
                      key={tierKey}
                      onClick={() => setFormData(prev => ({ ...prev, tier: tierKey }))}
                      className={`cursor-pointer rounded-xl p-4 border-2 transition-all duration-200 ${
                        formData.tier === tierKey
                          ? 'bg-teal-500/10 border-teal-500'
                          : 'bg-slate-900 border-slate-700 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className={`font-semibold ${formData.tier === tierKey ? 'text-teal-400' : 'text-white'}`}>
                          {tierKey}
                        </span>
                        {formData.tier === tierKey && <Check className="w-4 h-4 text-teal-500" />}
                      </div>
                      <div className="text-2xl font-bold text-white">${tiers[tierKey].price}<span className="text-sm font-normal text-gray-400">/user</span></div>
                      {tierKey === 'Yearly' && <span className="text-xs text-green-400 font-medium">Best Value</span>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Account Details */}
              <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-teal-400" /> Account Details
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Full Name</label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Jane Doe"
                      className="bg-slate-900 border-slate-700 text-white"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Work Email</label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="jane@company.com"
                      className="bg-slate-900 border-slate-700 text-white"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Company Name</label>
                    <Input
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="Acme Corp"
                      className="bg-slate-900 border-slate-700 text-white"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                     <label className="text-sm font-medium text-gray-300 flex justify-between">
                       <span>Number of Users</span>
                       <span className="text-teal-400 font-bold">{formData.employees}</span>
                     </label>
                     <div className="pt-2">
                       <input
                         type="range"
                         min="1"
                         max="100"
                         value={formData.employees}
                         onChange={handleEmployeeChange}
                         className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-500"
                       />
                       <div className="flex justify-between text-xs text-gray-500 mt-2">
                         <span>1 User</span>
                         <span>100 Users</span>
                       </div>
                     </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Summary Section */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className="bg-slate-800 rounded-2xl p-6 border border-teal-500/20 sticky top-24 shadow-xl shadow-teal-500/5">
                <h3 className="text-xl font-bold text-white mb-6">Order Summary</h3>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-gray-300 pb-4 border-b border-slate-700">
                    <span>Plan Type</span>
                    <span className="font-semibold text-white">{formData.tier}</span>
                  </div>
                  <div className="flex justify-between text-gray-300 pb-4 border-b border-slate-700">
                    <span>Price per User</span>
                    <span className="font-semibold text-white">${currentTierData.price}</span>
                  </div>
                  <div className="flex justify-between text-gray-300 pb-4 border-b border-slate-700">
                    <span>Users</span>
                    <span className="font-semibold text-white">{formData.employees}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-lg font-bold text-white">Total Due Now</span>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-teal-400">${calculateTotal()}</div>
                      <div className="text-xs text-gray-500">{currentTierData.billing}</div>
                    </div>
                  </div>
                </div>

                <div className="bg-teal-500/10 rounded-lg p-4 mb-6">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-gray-300">
                      <strong>100% Secure Checkout.</strong> Your subscription includes a 14-day money-back guarantee. No questions asked.
                    </p>
                  </div>
                </div>

                <Button 
                  onClick={handleSubmit} 
                  className="w-full bg-teal-500 hover:bg-teal-600 text-white h-12 text-lg mb-4"
                  disabled={loading}
                >
                  {loading ? 'Processing...' : 'Complete Subscription'}
                  {!loading && <ArrowRight className="ml-2 w-5 h-5" />}
                </Button>

                <p className="text-center text-xs text-gray-500">
                  By subscribing, you agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SubscribePage;
