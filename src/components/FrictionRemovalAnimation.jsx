
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, Video, FileText, Calendar, Cloud, CheckCircle, XCircle, Zap, Layers } from 'lucide-react';

const FrictionRemovalAnimation = () => {
  // Animation variants
  const containerVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.5 } }
  };

  const chaosIconVariants = {
    animate: {
      x: [0, 10, -10, 5, -5, 0],
      y: [0, -5, 5, -3, 3, 0],
      rotate: [0, 5, -5, 3, -3, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut"
      }
    }
  };

  const unifiedIconVariants = {
    initial: { scale: 0, opacity: 0 },
    animate: { 
      scale: 1, 
      opacity: 1,
      transition: { duration: 0.5, ease: "backOut" }
    }
  };

  const connectionLineVariants = {
    initial: { pathLength: 0, opacity: 0 },
    animate: { 
      pathLength: 1, 
      opacity: 1,
      transition: { duration: 1.5, ease: "easeInOut", delay: 0.5 }
    }
  };

  return (
    <div className="w-full bg-slate-50 rounded-2xl p-8 overflow-hidden shadow-inner border border-slate-200">
      <div className="grid lg:grid-cols-3 gap-8 items-center justify-items-center h-full min-h-[400px]">
        
        {/* State 1: Fragmented / Chaos */}
        <div className="relative w-full max-w-[280px] h-[300px] bg-white rounded-xl shadow-lg border border-red-100 p-6 flex flex-col items-center">
          <h3 className="text-sm font-bold text-red-500 mb-4 uppercase tracking-wider">Fragmented Tools</h3>
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Chaotic Orbit */}
            <motion.div variants={chaosIconVariants} animate="animate" className="absolute top-10 left-4">
              <div className="bg-red-50 p-3 rounded-lg border border-red-200 shadow-sm">
                <Mail className="w-6 h-6 text-red-400" />
              </div>
            </motion.div>
            <motion.div variants={chaosIconVariants} animate="animate" transition={{ delay: 0.2 }} className="absolute bottom-12 right-6">
              <div className="bg-orange-50 p-3 rounded-lg border border-orange-200 shadow-sm">
                <MessageSquare className="w-6 h-6 text-orange-400" />
              </div>
            </motion.div>
            <motion.div variants={chaosIconVariants} animate="animate" transition={{ delay: 0.5 }} className="absolute top-20 right-4">
              <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200 shadow-sm">
                <Video className="w-6 h-6 text-yellow-400" />
              </div>
            </motion.div>
            <motion.div variants={chaosIconVariants} animate="animate" transition={{ delay: 0.7 }} className="absolute bottom-6 left-10">
              <div className="bg-rose-50 p-3 rounded-lg border border-rose-200 shadow-sm">
                <FileText className="w-6 h-6 text-rose-400" />
              </div>
            </motion.div>
            
            {/* Visual Friction Indicators */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <XCircle className="w-16 h-16 text-red-100/50" />
            </div>
          </div>
          <p className="text-xs text-slate-400 text-center mt-2">Disconnected workflows create friction</p>
        </div>

        {/* State 2: Transformation / Process */}
        <div className="flex flex-col items-center justify-center relative w-full">
          <h3 className="text-sm font-bold text-brand-accent mb-4 uppercase tracking-wider">Removing Friction</h3>
          <div className="relative w-24 h-24 flex items-center justify-center">
            <div className="absolute inset-0 bg-brand-accent/10 rounded-full animate-pulse" />
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 border-4 border-t-brand-accent border-r-transparent border-b-brand-accent/30 border-l-transparent rounded-full"
            />
            <Zap className="w-8 h-8 text-brand-accent absolute" />
          </div>
          
          {/* Flowing Particles */}
          <div className="w-full h-12 mt-4 overflow-hidden relative">
            <motion.div 
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 w-full h-1 bg-gradient-to-r from-transparent via-brand-accent to-transparent opacity-50"
            />
          </div>
          <p className="text-xs text-slate-400 text-center">Consolidating & Optimizing</p>
        </div>

        {/* State 3: Unified / Seamless */}
        <div className="relative w-full max-w-[280px] h-[300px] bg-gradient-to-b from-white to-brand-primary/5 rounded-xl shadow-lg border border-brand-primary/20 p-6 flex flex-col items-center">
          <h3 className="text-sm font-bold text-brand-primary mb-4 uppercase tracking-wider">Unified Platform</h3>
          
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Central Hub */}
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="z-10 bg-brand-primary text-white p-4 rounded-full shadow-xl shadow-brand-primary/30"
            >
              <Layers className="w-8 h-8" />
            </motion.div>

            {/* Connected Satellites */}
            {[
              { Icon: Mail, x: 0, y: -70 },
              { Icon: MessageSquare, x: 60, y: -35 },
              { Icon: Video, x: 60, y: 35 },
              { Icon: Calendar, x: 0, y: 70 },
              { Icon: Cloud, x: -60, y: 35 },
              { Icon: FileText, x: -60, y: -35 },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{ opacity: 1, scale: 1, x: item.x, y: item.y }}
                transition={{ duration: 0.5, delay: 0.4 + (index * 0.1) }}
                className="absolute bg-white p-2 rounded-full shadow-md border border-brand-primary/10"
              >
                <item.Icon className="w-4 h-4 text-brand-primary" />
              </motion.div>
            ))}

            {/* Connecting Lines (SVG Overlay) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
              <motion.circle 
                cx="50%" 
                cy="50%" 
                r="60" 
                fill="none" 
                stroke="#3FBA8F" 
                strokeWidth="1" 
                strokeOpacity="0.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 0.8 }}
              />
            </svg>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5 }}
              className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full p-1"
            >
              <CheckCircle className="w-5 h-5" />
            </motion.div>
          </div>
          <p className="text-xs text-slate-400 text-center mt-2">Seamless integration & flow</p>
        </div>

      </div>
    </div>
  );
};

export default FrictionRemovalAnimation;
