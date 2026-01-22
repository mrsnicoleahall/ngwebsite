
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import WaveBackground from '@/components/WaveBackground';

const NotFoundPage = () => {
  return (
    <>
      <Helmet>
        <title>404 Not Found - NexGen Workplace</title>
        <meta name="description" content="The page you are looking for does not exist." />
      </Helmet>

      <div className="min-h-screen bg-slate-900 flex items-center justify-center relative overflow-hidden px-4">
        {/* Background Elements */}
        <WaveBackground fill="#3FBA8F" opacity={0.1} />
        <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-[1px]" />
        
        {/* Glowing Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-primary/20 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-accent/20 rounded-full blur-[128px] animate-pulse delay-1000" />

        <div className="relative z-10 max-w-2xl w-full text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-[150px] sm:text-[200px] font-bold leading-none text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-white to-brand-accent select-none drop-shadow-2xl">
              404
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-white">
              Page Not Found
            </h2>
            <p className="text-slate-400 text-lg max-w-lg mx-auto">
              Oops! It seems like you've ventured into uncharted virtual territory. The page you're looking for might have been moved, deleted, or never existed.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
              <Link to="/">
                <Button size="lg" className="bg-brand-primary hover:bg-brand-primary/90 text-white min-w-[160px]">
                  <Home className="mr-2 h-4 w-4" />
                  Back Home
                </Button>
              </Link>
              <Link to="/solutions">
                <Button size="lg" variant="outline" className="border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 min-w-[160px]">
                  <Search className="mr-2 h-4 w-4" />
                  Browse Solutions
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default NotFoundPage;
