
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import {
  Check, Calendar, Users, Building2, Mail, Phone, User,
  ArrowRight, Loader2, MessageSquare, Video, Star, Shield,
  Sparkles, Clock, CheckCircle, AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import contactInfo from '@/config/contactInfo';
import WaveBackground from '@/components/WaveBackground';
import { submitDemoRequest } from '@/lib/api';

const BookDemoPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  // Default to step 1 (1-100)
  const [sliderStep, setSliderStep] = useState(1);

  // Range mapping
  const rangeMapping = {
    1: "1-100",
    2: "101-500",
    3: "501-1000",
    4: "1001-2000",
    5: "2001+"
  };

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    users: '1-100', // Default value from slider step 1
    timeSlots: [],
    website: '' // Honeypot field
  });

  const [errors, setErrors] = useState({});

  // Time slots (General periods as requested previously)
  const timeSlots = [
    "Morning", 
    "Afternoon", 
    "Evening"
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
    // Clear submit error when user modifies form
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleCheckboxChange = (slot) => {
    setFormData(prev => {
      const currentSlots = prev.timeSlots;
      if (currentSlots.includes(slot)) {
        return { ...prev, timeSlots: currentSlots.filter(s => s !== slot) };
      } else {
        return { ...prev, timeSlots: [...currentSlots, slot] };
      }
    });
    // Clear time slots error
    if (errors.timeSlots) {
      setErrors(prev => ({ ...prev, timeSlots: null }));
    }
    // Clear submit error
    if (submitError) {
      setSubmitError(null);
    }
  };

  // Specific handler for the slider
  const handleSliderChange = (e) => {
    const newStep = parseInt(e.target.value);
    setSliderStep(newStep);
    
    // Map the step to the range string
    const rangeValue = rangeMapping[newStep];
    
    setFormData(prev => ({
      ...prev,
      users: rangeValue
    }));
    if (errors.users) setErrors(prev => ({ ...prev, users: null }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";

    if (!formData.email.trim()) newErrors.email = "Work email is required";
    else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) newErrors.email = "Invalid email address";

    if (!formData.company.trim()) newErrors.company = "Company name is required";
    if (!formData.users) newErrors.users = "Number of users is required";
    if (!formData.timeSlots || formData.timeSlots.length === 0) newErrors.timeSlots = "Please select at least one preferred time";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    // Honeypot check - if filled, silently "succeed"
    if (formData.website) {
      setSubmitted(true);
      return;
    }

    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await submitDemoRequest({
        fullName: formData.name,
        workEmail: formData.email,
        phoneNumber: formData.phone,
        companyName: formData.company,
        numberOfUsers: formData.users,
        preferredDemoTime: formData.timeSlots,
      });

      setSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        company: '',
        users: '1-100',
        timeSlots: [],
        website: ''
      });
      setSliderStep(1);
    } catch (error) {
      setSubmitError(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 relative overflow-hidden">
        <WaveBackground fill="#3FBA8F" opacity={0.05} />
        <Helmet>
          <title>Thank You - NexGen Workplace</title>
        </Helmet>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-3xl shadow-2xl max-w-md w-full text-center border border-slate-100 relative z-10"
        >
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse">
            <Check className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Request Sent!</h1>
          <p className="text-slate-600 mb-8 text-lg">
            Thank you for your interest in NexGen Virtual Workplace. One of our specialists will reach out to you at the email provided to confirm your demo time.
          </p>
          <Button onClick={() => setSubmitted(false)} variant="outline" className="w-full py-6 text-lg border-2">
            Book Another Demo
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Book a Demo - NexGen Virtual Workplace</title>
        <meta name="description" content="Schedule a personalized demo of NexGen Virtual Workplace. See how our platform can transform your remote team's productivity." />
      </Helmet>

      <div className="min-h-screen bg-slate-50 font-sans selection:bg-brand-primary selection:text-white flex flex-col">
        
        {/* Premium Hero Section - Structured with padding/margins instead of absolute positioning */}
        <section className="relative w-full py-20 lg:py-32 flex items-center justify-center overflow-hidden bg-slate-900">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1690192079529-9fd57e5b24d0" 
              alt="Modern office architecture" 
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-slate-900/60" />
          </div>

          <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-sm font-semibold mb-8 shadow-lg">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <span>Experience the Future of Work</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 tracking-tight leading-tight">
                See NexGen in <br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-white to-brand-accent">
                  Action
                </span>
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl text-slate-200 max-w-3xl mx-auto leading-relaxed font-light">
                Book a personalized tour of our virtual workplace platform tailored specifically to your organization's unique needs and culture.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Demo Options Section - Properly spaced grid layout below hero */}
        <section className="bg-slate-50 py-16 lg:py-24 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
               <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Choose Your Path</h2>
               <p className="text-slate-600 mt-2">Select the demo experience that fits your needs</p>
            </div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {[
                {
                  icon: Video,
                  title: "Live Walkthrough",
                  desc: "Tour a live virtual office environment with an expert guide.",
                  action: "Book Below",
                  color: "bg-blue-500"
                },
                {
                  icon: MessageSquare,
                  title: "Use Case Discussion",
                  desc: "Discuss your specific needs, from BPO to Enterprise scale.",
                  action: "Book Below",
                  color: "bg-purple-500"
                },
                {
                  icon: Phone,
                  title: "Direct Contact",
                  desc: "Skip the calendar and connect with sales immediately.",
                  action: "Call Now",
                  color: "bg-green-500",
                  link: `tel:${contactInfo.displayPhone}`
                }
              ].map((card, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-slate-100 group relative overflow-hidden flex flex-col"
                >
                  <div className={`absolute top-0 left-0 w-full h-1 ${card.color}`} />
                  <div className={`w-14 h-14 ${card.color} bg-opacity-10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-opacity-20 transition-colors`}>
                    <card.icon className={`w-7 h-7 ${card.color.replace('bg-', 'text-')}`} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{card.title}</h3>
                  <p className="text-slate-600 mb-6 flex-grow">{card.desc}</p>
                  {card.link ? (
                    <a href={card.link} className="flex items-center text-sm font-bold text-slate-900 group-hover:text-brand-primary transition-colors mt-auto">
                      {card.action} <ArrowRight className="ml-2 w-4 h-4" />
                    </a>
                  ) : (
                    <span className="flex items-center text-sm font-bold text-brand-primary/80 cursor-default mt-auto">
                      {card.action} <ArrowRight className="ml-2 w-4 h-4" />
                    </span>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Main Form Section - Separated with padding */}
        <section className="bg-slate-50 pb-24 pt-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
              
              {/* Left Column: Form (3/5 width on desktop) */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-3 order-2 lg:order-1"
              >
                <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden relative">
                  {/* Header */}
                  <div className="bg-white border-b border-slate-100 p-8">
                    <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                      <Calendar className="w-6 h-6 text-brand-primary" />
                      Schedule Your Demo
                    </h2>
                    <p className="text-slate-500 mt-2">Fill out the form below and we'll confirm your slot.</p>
                  </div>
                  
                  <div className="p-8 md:p-10">
                    {/* Error Message */}
                    {submitError && (
                      <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <p className="text-red-800 text-sm">{submitError}</p>
                      </div>
                    )}

                    <form onSubmit={onSubmit} className="space-y-6">
                      {/* Honeypot field - hidden from users */}
                      <input
                        type="text"
                        name="website"
                        value={formData.website}
                        onChange={handleInputChange}
                        className="absolute -left-[9999px] opacity-0 pointer-events-none"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                      />

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                            <User className="w-4 h-4 text-slate-400" /> Full Name <span className="text-red-500">*</span>
                          </label>
                          <Input 
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="John Doe" 
                            className={`h-12 bg-slate-50 border-slate-200 focus:bg-white transition-all ${errors.name ? "border-red-500 focus:ring-red-200" : "focus:border-brand-primary focus:ring-brand-primary/20"}`}
                          />
                          {errors.name && <span className="text-xs text-red-500 font-medium">{errors.name}</span>}
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                            <Phone className="w-4 h-4 text-slate-400" /> Phone Number
                          </label>
                          <Input 
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+1 (555) 000-0000" 
                            className={`h-12 bg-slate-50 border-slate-200 focus:bg-white transition-all ${errors.phone ? "border-red-500 focus:ring-red-200" : "focus:border-brand-primary focus:ring-brand-primary/20"}`}
                          />
                          {errors.phone && <span className="text-xs text-red-500 font-medium">{errors.phone}</span>}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                            <Mail className="w-4 h-4 text-slate-400" /> Work Email <span className="text-red-500">*</span>
                          </label>
                          <Input 
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="john@company.com" 
                            type="email"
                            className={`h-12 bg-slate-50 border-slate-200 focus:bg-white transition-all ${errors.email ? "border-red-500 focus:ring-red-200" : "focus:border-brand-primary focus:ring-brand-primary/20"}`}
                          />
                          {errors.email && <span className="text-xs text-red-500 font-medium">{errors.email}</span>}
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                            <Building2 className="w-4 h-4 text-slate-400" /> Company Name <span className="text-red-500">*</span>
                          </label>
                          <Input 
                            name="company"
                            value={formData.company}
                            onChange={handleInputChange}
                            placeholder="Acme Corp" 
                            className={`h-12 bg-slate-50 border-slate-200 focus:bg-white transition-all ${errors.company ? "border-red-500 focus:ring-red-200" : "focus:border-brand-primary focus:ring-brand-primary/20"}`}
                          />
                          {errors.company && <span className="text-xs text-red-500 font-medium">{errors.company}</span>}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                          <Users className="w-4 h-4 text-slate-400" /> Number of Users <span className="text-red-500">*</span>
                        </label>

                        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 transition-all hover:border-slate-300">
                          <div className="space-y-6">
                            <div className="flex justify-between items-end">
                              <span className="text-sm font-medium text-slate-500">Selected Range</span>
                              <div className="flex items-baseline gap-1">
                                <span className="text-2xl font-bold text-brand-primary">{rangeMapping[sliderStep]}</span>
                                <span className="text-sm text-slate-500 font-medium ml-1">users</span>
                              </div>
                            </div>
                            
                            <div className="relative h-4 w-full rounded-full bg-slate-200 flex items-center">
                              {/* Invisible range input for interaction */}
                              <input
                                type="range"
                                min="1"
                                max="5"
                                step="1"
                                value={sliderStep}
                                onChange={handleSliderChange}
                                className="absolute top-0 w-full h-full appearance-none bg-transparent cursor-pointer z-20 [&::-webkit-slider-thumb]:appearance-none [&::-moz-range-thumb]:appearance-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-brand-primary [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:shadow-lg [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-brand-primary"
                              />
                              
                              {/* Visible Track Background */}
                              <div 
                                className="absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-brand-primary to-emerald-400 z-10 pointer-events-none transition-all duration-300"
                                style={{ width: `${((sliderStep - 1) / 4) * 100}%` }}
                              />
                              
                              {/* Steps markers */}
                              <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-0.5 z-0 pointer-events-none">
                                {[1, 2, 3, 4, 5].map((step) => (
                                  <div 
                                    key={step} 
                                    className={`w-2 h-2 rounded-full transition-colors duration-300 ${step <= sliderStep ? 'bg-white/50' : 'bg-slate-300'}`} 
                                  />
                                ))}
                              </div>
                            </div>
                            
                            <div className="flex justify-between text-xs text-slate-400 font-medium">
                              <span>1-100</span>
                              <span>2001+</span>
                            </div>
                          </div>
                        </div>
                        {errors.users && <span className="text-xs text-red-500 font-medium block mt-1">{errors.users}</span>}
                      </div>

                      <div className="space-y-4 pt-4 border-t border-slate-100">
                        <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                          <Clock className="w-4 h-4 text-slate-400" /> Preferred Demo Time <span className="text-red-500">*</span>
                          <span className="text-slate-400 font-normal">(Select all that apply)</span>
                        </label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          {timeSlots.map((slot) => (
                            <label
                              key={slot}
                              className={`relative flex cursor-pointer rounded-xl border p-3 transition-all duration-200 ${
                                formData.timeSlots.includes(slot)
                                  ? "bg-brand-primary/5 border-brand-primary text-brand-primary shadow-sm"
                                  : errors.timeSlots
                                    ? "bg-white border-red-300 hover:bg-slate-50 text-slate-600"
                                    : "bg-white border-slate-200 hover:bg-slate-50 text-slate-600"
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                                  formData.timeSlots.includes(slot) ? "bg-brand-primary border-brand-primary" : "border-slate-300 bg-white"
                                }`}>
                                  {formData.timeSlots.includes(slot) && <Check className="w-3 h-3 text-white" />}
                                </div>
                                <span className="text-sm font-medium">{slot}</span>
                              </div>
                              <input
                                type="checkbox"
                                checked={formData.timeSlots.includes(slot)}
                                onChange={() => handleCheckboxChange(slot)}
                                className="sr-only"
                              />
                            </label>
                          ))}
                        </div>
                        {errors.timeSlots && <span className="text-xs text-red-500 font-medium">{errors.timeSlots}</span>}
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full h-14 text-lg bg-brand-primary hover:bg-brand-primary/90 text-white shadow-xl shadow-brand-primary/25 rounded-xl transition-all hover:scale-[1.01] mt-4"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Sending Request...
                          </>
                        ) : (
                          <>
                            Book Your Demo
                            <ArrowRight className="ml-2 h-5 w-5" />
                          </>
                        )}
                      </Button>
                      
                      <p className="text-xs text-center text-slate-400 mt-6 flex items-center justify-center gap-2">
                        <Shield className="w-3 h-3" />
                        Your information is secure and will never be shared.
                      </p>
                    </form>
                  </div>
                </div>
              </motion.div>

              {/* Right Column: Benefits & Info (2/5 width) */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-2 space-y-8 order-1 lg:order-2"
              >
                {/* Why Choose Us */}
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-6">Why See a Demo?</h3>
                  <div className="space-y-6">
                    {[
                      { title: "Tailored Walkthrough", desc: "See exactly how NexGen fits your specific industry use case." },
                      { title: "No Obligation", desc: "Get all your questions answered without any pressure to commit." },
                      { title: "Live ROI Analysis", desc: "Understand potential cost savings and productivity gains instantly." }
                    ].map((item, i) => (
                      <div key={i} className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                          <Check className="w-5 h-5 text-brand-primary" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900">{item.title}</h4>
                          <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Direct Contact Card */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/20 blur-3xl rounded-full transform translate-x-1/2 -translate-y-1/2" />
                  
                  <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-yellow-400" />
                    Prefer to talk now?
                  </h4>
                  
                  <div className="space-y-4 relative z-10">
                    <a href={`tel:${contactInfo.displayPhone}`} className="flex items-center gap-4 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors border border-white/10 group">
                      <div className="w-10 h-10 rounded-full bg-brand-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Phone className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-300 font-medium uppercase tracking-wider">Call Sales</p>
                        <p className="text-lg font-bold">{contactInfo.displayPhone}</p>
                      </div>
                    </a>
                    
                    <a href={`mailto:${contactInfo.displayEmail}`} className="flex items-center gap-4 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors border border-white/10 group">
                      <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Mail className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-300 font-medium uppercase tracking-wider">Email Us</p>
                        <p className="text-lg font-bold">{contactInfo.displayEmail}</p>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Trust Badge / Quote */}
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 italic text-slate-600 text-sm">
                  "The demo completely changed our perspective on remote work. Seeing the virtual floor plan in action made us realize what we were missing."
                  <div className="mt-4 flex items-center gap-3 not-italic">
                    <div className="w-8 h-8 bg-slate-200 rounded-full" />
                    <div>
                      <p className="font-bold text-slate-900 text-xs">Sarah J.</p>
                      <p className="text-xs text-slate-500">VP of Operations</p>
                    </div>
                    <div className="ml-auto flex text-yellow-400">
                      {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
                    </div>
                  </div>
                </div>

              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default BookDemoPage;
