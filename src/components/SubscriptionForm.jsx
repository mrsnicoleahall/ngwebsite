
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';

const SubscriptionForm = () => {
  const { toast } = useToast();
  const [selectedTier, setSelectedTier] = useState('Professional');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: ''
  });

  const tiers = [
    {
      id: 'Starter',
      name: 'Starter',
      price: '$15',
      period: '/user/mo',
      features: ['Up to 10 users', 'Basic Virtual Workplace', 'Standard Support', 'Mobile Access']
    },
    {
      id: 'Professional',
      name: 'Professional',
      price: '$25',
      period: '/user/mo',
      features: ['Up to 50 users', 'Advanced Workplace Layouts', 'Priority Support', 'Meeting Recording', 'Analytics Dashboard'],
      popular: true
    },
    {
      id: 'Enterprise',
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      features: ['Unlimited users', 'Custom Floor Plans', 'Dedicated Success Manager', 'SSO & Advanced Security', 'API Access']
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Subscription Request Received!",
        description: `Thanks ${formData.name}! We'll contact you shortly to set up your ${selectedTier} plan.`,
        variant: "default",
      });
      setFormData({ name: '', email: '', company: '', phone: '' });
    }, 1500);
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-3 gap-8 mb-12">
        {tiers.map((tier) => (
          <motion.div
            key={tier.id}
            whileHover={{ y: -5 }}
            onClick={() => setSelectedTier(tier.id)}
            className={`cursor-pointer rounded-2xl p-6 border-2 transition-all duration-300 relative ${
              selectedTier === tier.id 
                ? 'bg-white border-brand-primary shadow-xl shadow-brand-primary/10' 
                : 'bg-slate-50 border-slate-200 hover:border-slate-300'
            }`}
          >
            {tier.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-primary text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                Most Popular
              </div>
            )}
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">{tier.name}</h3>
                <div className="mt-2 flex items-baseline">
                  <span className="text-3xl font-bold text-slate-900">{tier.price}</span>
                  <span className="text-slate-500 text-sm ml-1">{tier.period}</span>
                </div>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                selectedTier === tier.id ? 'border-brand-primary bg-brand-primary' : 'border-slate-300'
              }`}>
                {selectedTier === tier.id && <Check className="w-4 h-4 text-white" />}
              </div>
            </div>
            <ul className="space-y-3 mt-6">
              {tier.features.map((feature, idx) => (
                <li key={idx} className="flex items-center text-sm text-slate-600">
                  <Check className="w-4 h-4 text-brand-primary mr-2 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-lg">
        <h3 className="text-2xl font-bold text-slate-900 mb-6">Complete Your Subscription</h3>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Full Name</label>
              <Input
                required
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="John Doe"
                className="bg-slate-50 border-slate-200 text-slate-900"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Email Address</label>
              <Input
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="john@company.com"
                className="bg-slate-50 border-slate-200 text-slate-900"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Company Name</label>
              <Input
                required
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                placeholder="Acme Inc."
                className="bg-slate-50 border-slate-200 text-slate-900"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Phone Number</label>
              <Input
                required
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="+1 (555) 000-0000"
                className="bg-slate-50 border-slate-200 text-slate-900"
              />
            </div>
          </div>
          
          <div className="pt-4">
            {/* Updated CTA Button Color to #F5A25D */}
            <Button 
              type="submit" 
              className="w-full bg-[#F5A25D] hover:bg-[#d98a48] text-white h-12 text-lg border-none"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Processing...
                </>
              ) : (
                <>
                  Subscribe to {selectedTier} Plan
                  <ArrowRight className="ml-2 h-5 w-5" />
                </>
              )}
            </Button>
            <p className="text-center text-slate-500 text-sm mt-4">
              By subscribing you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SubscriptionForm;
