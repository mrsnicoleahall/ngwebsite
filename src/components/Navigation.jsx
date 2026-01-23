
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  const toggleDropdown = (name) => {
    if (activeDropdown === name) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(name);
    }
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    {
      name: 'Solutions',
      path: '/solutions',
      isDropdown: true,
      items: [
        { name: 'Small and Medium-Sized Businesses', path: '/smb-solutions' },
        { name: 'Enterprise', path: '/enterprise-solutions' },
        { name: 'BPO Solutions', path: '/bpo-solutions' },
        { name: 'CCaaS Solutions', path: '/ccaas-solutions' },
        { name: 'Webex Integration', path: '/webex-solutions' },
        { name: 'View All Solutions', path: '/solutions', isViewAll: true }
      ]
    },
    { name: 'Pricing', path: '/pricing' },
    { 
      name: 'Resources', 
      path: '/resources',
      isDropdown: true,
      items: [
        // Removed 'Resource Center' from Resources dropdown as requested
        { name: 'Use Cases', path: '/use-cases' },
        { name: 'FAQ', path: '/faq' },
        { name: 'Blog', path: '/blog' }
      ]
    },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white/90 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src="https://horizons-cdn.hostinger.com/40c5e642-7286-4efc-9977-6fafba669628/nexgenlonglogo-uxLmm.png" alt="NexGen Virtual Workplace Logo" className="h-12 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              item.isDropdown ? (
                <div key={item.name} className="relative group">
                  <button 
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-1 ${
                      location.pathname.includes(item.path) 
                        ? 'bg-brand-primary/10 text-brand-primary' 
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {item.name}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <div className="absolute left-0 mt-2 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50">
                    <div className="bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden py-2 ring-1 ring-slate-900/5">
                      {item.items.map((subItem, idx) => (
                        <React.Fragment key={subItem.path}>
                          {subItem.isViewAll && (
                            <div className="border-t border-slate-100 my-1" />
                          )}
                          <Link
                            to={subItem.path}
                            className={`block px-4 py-3 text-sm transition-colors ${
                              subItem.isViewAll
                                ? 'text-brand-primary font-semibold hover:bg-brand-primary/10 flex items-center gap-2'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-brand-primary'
                            }`}
                          >
                            {subItem.name}
                            {subItem.isViewAll && <ArrowRight className="w-4 h-4" />}
                          </Link>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive(item.path) 
                      ? 'bg-brand-primary/10 text-brand-primary' 
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {item.name}
                </Link>
              )
            ))}
            
            <Link to="/book-demo">
              {/* Updated CTA Button Color to #F5A25D */}
              <Button size="sm" className="ml-4 bg-[#F5A25D] hover:bg-[#d98a48] text-white shadow-lg shadow-[#F5A25D]/20 border-none">
                Book a Demo
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-4">
             <Link to="/book-demo" className="hidden sm:block">
              {/* Updated CTA Button Color to #F5A25D */}
              <Button size="sm" className="bg-[#F5A25D] hover:bg-[#d98a48] text-white text-xs border-none">
                Book a Demo
              </Button>
            </Link>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)} className="text-slate-700 hover:bg-slate-100">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden overflow-hidden bg-white border-t border-slate-200"
            >
              <div className="py-4 space-y-2 px-4 pb-6 shadow-inner">
                {navItems.map((item) => (
                  item.isDropdown ? (
                    <div key={item.name} className="space-y-2">
                      <button 
                        onClick={() => toggleDropdown(item.name)}
                        className="flex items-center justify-between w-full px-4 py-3 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100"
                      >
                        {item.name}
                        <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === item.name ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {activeDropdown === item.name && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pl-4 space-y-1 overflow-hidden"
                          >
                            {item.items.map((subItem) => (
                              <React.Fragment key={subItem.path}>
                                {subItem.isViewAll && (
                                  <div className="border-t border-slate-200 my-2" />
                                )}
                                <Link
                                  to={subItem.path}
                                  onClick={() => setIsOpen(false)}
                                  className={`block px-4 py-2 text-sm rounded-lg ${
                                    subItem.isViewAll
                                      ? 'text-brand-primary font-semibold hover:bg-brand-primary/10 flex items-center gap-2'
                                      : 'text-slate-500 hover:text-brand-primary hover:bg-slate-50'
                                  }`}
                                >
                                  {subItem.name}
                                  {subItem.isViewAll && <ArrowRight className="w-4 h-4" />}
                                </Link>
                              </React.Fragment>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                        isActive(item.path) 
                          ? 'bg-brand-primary/10 text-brand-primary' 
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {item.name}
                    </Link>
                  )
                ))}
                <div className="pt-4 mt-4 border-t border-slate-200">
                  <Link to="/book-demo" onClick={() => setIsOpen(false)} className="block">
                    {/* Updated CTA Button Color to #F5A25D */}
                    <Button className="w-full bg-[#F5A25D] hover:bg-[#d98a48] text-white h-12 text-lg border-none">
                      Book a Demo
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navigation;
