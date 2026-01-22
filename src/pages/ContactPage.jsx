
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });

  const handleChange = e => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    // Simulate form submission
    toast({
      title: "Message Sent!",
      description: "Thanks for reaching out. We'll get back to you shortly.",
      variant: "default"
    });
    setFormData({
      name: '',
      email: '',
      company: '',
      phone: '',
      message: ''
    });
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

        <section className="py-20"> {/* Added padding-top to increase spacing */}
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
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-slate-700">Full Name</label>
                      <Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-brand-primary" required />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-slate-700">Email Address</label>
                      <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john@company.com" className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-brand-primary" required />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="company" className="text-sm font-medium text-slate-700">Company Name</label>
                      <Input id="company" name="company" value={formData.company} onChange={handleChange} placeholder="Your Company" className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-brand-primary" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium text-slate-700">Phone Number</label>
                      <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-brand-primary" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-slate-700">Message</label>
                    <Textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="How can we help you?" className="min-h-[150px] bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-brand-primary" required />
                  </div>

                  <Button type="submit" className="w-full bg-brand-primary hover:bg-orange-600 text-white py-6 text-lg group">
                    Send Message
                    <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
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
