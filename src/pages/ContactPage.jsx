
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Clock, Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { submitContactMessage } from '@/lib/api';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    phone: '',
    message: '',
    website: '' // Honeypot field
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
    // Clear submit status when user modifies form
    if (submitStatus) {
      setSubmitStatus(null);
      setSubmitMessage('');
    }
  };

  const validateEmail = (email) => {
    return /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email);
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot check - if filled, silently "succeed"
    if (formData.website) {
      setSubmitStatus('success');
      setSubmitMessage("Thanks for reaching out. We'll get back to you shortly.");
      setFormData({
        fullName: '',
        email: '',
        company: '',
        phone: '',
        message: '',
        website: ''
      });
      return;
    }

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);
    setSubmitMessage('');

    try {
      await submitContactMessage({
        fullName: formData.fullName,
        email: formData.email,
        company: formData.company,
        phone: formData.phone,
        message: formData.message
      });

      setSubmitStatus('success');
      setSubmitMessage("Thanks for reaching out. We'll get back to you shortly.");
      setFormData({
        fullName: '',
        email: '',
        company: '',
        phone: '',
        message: '',
        website: ''
      });
    } catch (error) {
      setSubmitStatus('error');
      setSubmitMessage(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [{
    icon: Phone,
    title: 'Call Us',
    details: '1-561-270-0227',
    description: 'Mon-Fri from 8am to 6pm EST'
  }, {
    icon: Mail,
    title: 'Email Us',
    details: 'sales@ngvw.io',
    description: 'We usually respond within 24 hours'
  }, {
    icon: MapPin,
    title: 'Visit Us',
    details: '2234 N. Federal HWY, Ste. 1034',
    description: 'Boca Raton, Florida 33431'
  }, {
    icon: Clock,
    title: 'Support Hours',
    details: '24/7 Support',
    description: 'Available for enterprise clients'
  }];

  return (
    <>
      <Helmet>
        <title>Contact Us | NexGen Virtual Workplace</title>
        <meta name="description" content="Contact NexGen Virtual Workplace for sales inquiries, customer support, or partnership opportunities. We're here to help you transform your business." />
        <meta name="keywords" content="contact nexgen, sales support, customer service, business inquiries, help desk" />
      </Helmet>

      <div className="bg-white">
        {/* Header */}
        <section className="relative overflow-hidden py-20 lg:py-24">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 via-transparent to-brand-secondary/5" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6
          }}>
              <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
                Get in <span className="text-brand-primary">Touch</span>
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Have questions about our solutions? Ready to get started? We're here to help you transform your business.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

              {/* Contact Information */}
              <motion.div initial={{
              opacity: 0,
              x: -50
            }} animate={{
              opacity: 1,
              x: 0
            }} transition={{
              duration: 0.6,
              delay: 0.2
            }}>
                <h2 className="text-2xl font-bold text-slate-900 mb-8">Contact Information</h2>
                <div className="grid sm:grid-cols-2 gap-8 mb-12">
                  {contactInfo.map((item, index) => {
                  const Icon = item.icon;
                  return <div key={index} className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                        <div className="w-12 h-12 bg-brand-primary/10 rounded-lg flex items-center justify-center mb-4">
                          <Icon className="h-6 w-6 text-brand-primary" />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
                        <p className="text-brand-primary font-medium mb-1">{item.details}</p>
                        <p className="text-slate-500 text-sm">{item.description}</p>
                      </div>;
                })}
                </div>

                <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Global Headquarters</h3>
                  <div className="aspect-video w-full bg-slate-100 rounded-lg overflow-hidden relative">
                    <img src="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/bocaraton-Qd4zO.webp" alt="Workplace Map Location" className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity" loading="lazy" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <a
                        href="https://maps.app.goo.gl/9zrfqCZ25SeWnaRo8"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button variant="secondary" className="bg-white/90 text-slate-900 hover:bg-white shadow-md">
                          View on Map
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div initial={{
              opacity: 0,
              x: 50
            }} animate={{
              opacity: 1,
              x: 0
            }} transition={{
              duration: 0.6,
              delay: 0.4
            }} className="bg-white rounded-2xl p-8 border border-slate-200 shadow-xl">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h2>

                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-green-800 text-sm">{submitMessage}</p>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <p className="text-red-800 text-sm">{submitMessage}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Honeypot field - hidden from users */}
                  <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    className="absolute -left-[9999px] opacity-0 pointer-events-none"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="fullName" className="text-sm font-medium text-slate-700">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <Input
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className={`bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-brand-primary ${errors.fullName ? 'border-red-500' : ''}`}
                      />
                      {errors.fullName && <span className="text-xs text-red-500">{errors.fullName}</span>}
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-slate-700">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        className={`bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-brand-primary ${errors.email ? 'border-red-500' : ''}`}
                      />
                      {errors.email && <span className="text-xs text-red-500">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="company" className="text-sm font-medium text-slate-700">Company Name</label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your Company"
                        className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-brand-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium text-slate-700">Phone Number</label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 000-0000"
                        className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-brand-primary"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-slate-700">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="How can we help you?"
                      className={`min-h-[150px] bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-brand-primary ${errors.message ? 'border-red-500' : ''}`}
                    />
                    {errors.message && <span className="text-xs text-red-500">{errors.message}</span>}
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-brand-primary hover:bg-orange-600 text-white py-6 text-lg group"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </Button>
                </form>
              </motion.div>

            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ContactPage;
