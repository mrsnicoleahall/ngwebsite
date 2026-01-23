
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, Apple } from 'lucide-react';
import contactInfo from '@/config/contactInfo';

const Footer = () => {
  const socialLinks = [
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/nexgenvirtualoffice/', icon: Linkedin },
    { name: 'Twitter', href: 'https://x.com/nexgenvo', icon: Twitter },
    { name: 'Facebook', href: 'https://www.facebook.com/nexgenvirtualoffice', icon: Facebook },
    { name: 'Instagram', href: 'https://www.instagram.com/nexgenvo', icon: Instagram },
  ];

  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <Link to="/" className="flex items-center mb-6">
              <img src="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/nexgenlonglogo-oCMyI.png" alt="NexGen Virtual Workplace Logo" className="h-10 w-auto" />
            </Link>
            <p className="text-slate-600 mb-6">We build workplaces that cultivate real-time communication, community, collaboration, and culture for all work environments. Work from anywhere, grow everywhere with NexGen Virtual Workplace.</p>

            {/* Social Links */}
            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-brand-primary transition-colors"
                >
                  <social.icon className="h-5 w-5" />
                  <span className="sr-only">{social.name}</span>
                </a>
              ))}
            </div>

            {/* App Store Badge */}
            <a
              href="https://apps.apple.com/us/app/nexgen-virtual-workplace/id6753282110"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <Apple className="h-5 w-5" />
              <div className="text-left">
                <div className="text-[10px] leading-tight">Download on the</div>
                <div className="text-sm font-semibold leading-tight">App Store</div>
              </div>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-slate-900 font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/about" className="text-slate-600 hover:text-brand-primary transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/solutions" className="text-slate-600 hover:text-brand-primary transition-colors">Solutions</Link>
              </li>
              <li>
                <Link to="/partners" className="text-slate-600 hover:text-brand-primary transition-colors">Partners</Link>
              </li>
              <li>
                <Link to="/pricing" className="text-slate-600 hover:text-brand-primary transition-colors">Pricing</Link>
              </li>
              <li>
                <Link to="/blog" className="text-slate-600 hover:text-brand-primary transition-colors">Blog</Link>
              </li>
              <li>
                <Link to="/faq" className="text-slate-600 hover:text-brand-primary transition-colors">FAQ</Link>
              </li>
              <li>
                <Link to="/book-demo" className="text-slate-600 hover:text-brand-primary transition-colors">Book a Demo</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-slate-900 font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-slate-600">
                <MapPin className="h-5 w-5 text-brand-primary flex-shrink-0 mt-0.5" />
                <span>
                  {contactInfo.address.street},<br />
                  {contactInfo.address.city}, {contactInfo.address.state} {contactInfo.address.zip}
                </span>
              </li>
              <li className="flex items-center space-x-3 text-slate-600">
                <Phone className="h-5 w-5 text-brand-primary flex-shrink-0" />
                <a href={`tel:${contactInfo.displayPhone}`} className="hover:text-brand-primary transition-colors">
                  {contactInfo.displayPhone}
                </a>
              </li>
              <li className="flex items-center space-x-3 text-slate-600">
                <Mail className="h-5 w-5 text-brand-primary flex-shrink-0" />
                <a href={`mailto:${contactInfo.displayEmail}`} className="hover:text-brand-primary transition-colors">
                  {contactInfo.displayEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} NexGen Virtual Workplace. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <Link to="/privacy-policy" className="text-slate-500 hover:text-brand-primary transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="text-slate-500 hover:text-brand-primary transition-colors">Terms of Service</Link>
            <Link to="/terms-of-use" className="text-slate-500 hover:text-brand-primary transition-colors">Terms of Use</Link>
            <Link to="/cookie-policy" className="text-slate-500 hover:text-brand-primary transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
