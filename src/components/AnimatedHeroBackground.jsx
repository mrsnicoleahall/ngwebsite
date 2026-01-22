
import React from 'react';
import WaveBackground from './WaveBackground';

const AnimatedHeroBackground = () => {
  return (
    <WaveBackground 
      className="absolute inset-0 w-full h-full overflow-hidden bg-[#F1F8F6]"
      fill="#3FBA8F"
      opacity={0.05}
    />
  );
};

export default AnimatedHeroBackground;
