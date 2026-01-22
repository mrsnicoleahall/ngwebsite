
import React from 'react';
import { motion } from 'framer-motion';

const WaveBackground = ({ 
  className = "absolute inset-0 w-full h-full overflow-hidden bg-[#F1F8F6]",
  fill = "#3FBA8F",
  opacity = 0.05
}) => {
  return (
    <div className={className}>
      <svg
        className="w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          d="M0 0 Q 50 50 100 0 V 100 H 0 Z"
          fill={fill}
          initial={{ opacity: opacity }}
          animate={{ 
            d: [
              "M0 0 Q 50 50 100 0 V 100 H 0 Z",
              "M0 0 Q 50 60 100 0 V 100 H 0 Z",
              "M0 0 Q 50 40 100 0 V 100 H 0 Z",
              "M0 0 Q 50 50 100 0 V 100 H 0 Z"
            ] 
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          style={{ willChange: 'auto' }}
        />
        
        <motion.path
          d="M0 100 Q 50 50 100 100 V 100 H 0 Z"
          fill={fill}
          initial={{ opacity: opacity * 0.7 }}
          animate={{ 
            d: [
              "M0 100 Q 50 60 100 100 V 100 H 0 Z",
              "M0 100 Q 50 40 100 100 V 100 H 0 Z",
              "M0 100 Q 50 50 100 100 V 100 H 0 Z",
              "M0 100 Q 50 60 100 100 V 100 H 0 Z"
            ] 
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          style={{ willChange: 'auto' }}
        />
      </svg>
    </div>
  );
};

export default WaveBackground;
