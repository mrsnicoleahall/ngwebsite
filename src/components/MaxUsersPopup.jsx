
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import contactInfo from '@/config/contactInfo';

const MaxUsersPopup = ({ isOpen, maxValue, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="absolute left-0 right-0 z-50 mx-auto mt-4 w-full max-w-md"
        >
          <div className="relative overflow-hidden rounded-xl border border-white/20 bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-slate-900/95 p-6 shadow-2xl backdrop-blur-xl ring-1 ring-black/5">
            {/* Background decorative glow */}
            <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-brand-primary/20 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-brand-accent/20 blur-3xl" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-3 top-3 rounded-full p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Close popup"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative flex flex-col gap-4">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary/20 text-brand-primary ring-1 ring-brand-primary/30">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-semibold text-white">
                    Need more than {maxValue} users?
                  </h4>
                  <p className="text-sm text-slate-300">
                    Call us to price the package for you. We offer special enterprise volume discounts.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 pl-14">
                <div className="flex flex-wrap gap-4 text-sm text-slate-300">
                  <span className="flex items-center gap-2">
                    <Phone className="h-3 w-3 text-brand-accent" />
                    {contactInfo.phone}
                  </span>
                  <span className="flex items-center gap-2">
                    <Mail className="h-3 w-3 text-brand-accent" />
                    {contactInfo.email}
                  </span>
                </div>

                <Link to="/contact" className="mt-2 w-full">
                  <Button 
                    size="sm" 
                    className="w-full justify-between bg-white/10 text-white hover:bg-white/20 hover:text-white border border-white/10"
                  >
                    Contact Sales Team
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MaxUsersPopup;
