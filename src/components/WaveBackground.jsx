
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const WaveBackground = ({
  className = "absolute inset-0 w-full h-full overflow-hidden bg-[#F1F8F6]",
  fill = "#3FBA8F",
  opacity = 0.05
}) => {
  // Disable animations on mobile to prevent flickering
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Static path for mobile, animated for desktop
  if (isMobile) {
    return (
      <div className={className}>
        <svg
          className="w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 0 Q 50 50 100 0 V 100 H 0 Z"
            fill={fill}
            opacity={opacity}
          />
          <path
            d="M0 100 Q 50 50 100 100 V 100 H 0 Z"
            fill={fill}
            opacity={opacity * 0.7}
          />
        </svg>
      </div>
    );
  }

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
        />
      </svg>
    </div>
  );
};

export default WaveBackground;
