import React from 'react';
import WaveBackground from '@/components/WaveBackground';

export default {
  title: 'Components/WaveBackground',
  component: WaveBackground,
  parameters: {
    layout: 'fullscreen',
  },
};

export const Default = () => (
  <div className="relative w-full h-[400px]">
    <WaveBackground />
    <div className="relative z-10 flex items-center justify-center h-full">
      <h1 className="text-3xl font-bold text-slate-800">Content Over Wave</h1>
    </div>
  </div>
);

export const CustomColors = () => (
  <div className="space-y-8 p-4">
    <div className="relative w-full h-[200px] rounded-xl overflow-hidden">
      <WaveBackground
        className="absolute inset-0 w-full h-full overflow-hidden bg-[#F1F8F6]"
        fill="#3FBA8F"
        opacity={0.1}
      />
      <div className="relative z-10 flex items-center justify-center h-full">
        <span className="text-lg font-medium text-brand-primary">Primary Green</span>
      </div>
    </div>

    <div className="relative w-full h-[200px] rounded-xl overflow-hidden">
      <WaveBackground
        className="absolute inset-0 w-full h-full overflow-hidden bg-orange-50"
        fill="#F76E23"
        opacity={0.1}
      />
      <div className="relative z-10 flex items-center justify-center h-full">
        <span className="text-lg font-medium text-brand-accent">Accent Orange</span>
      </div>
    </div>

    <div className="relative w-full h-[200px] rounded-xl overflow-hidden">
      <WaveBackground
        className="absolute inset-0 w-full h-full overflow-hidden bg-blue-50"
        fill="#1E3A5F"
        opacity={0.1}
      />
      <div className="relative z-10 flex items-center justify-center h-full">
        <span className="text-lg font-medium text-brand-secondary">Secondary Blue</span>
      </div>
    </div>
  </div>
);

export const HighOpacity = () => (
  <div className="relative w-full h-[400px]">
    <WaveBackground
      className="absolute inset-0 w-full h-full overflow-hidden bg-white"
      fill="#3FBA8F"
      opacity={0.2}
    />
    <div className="relative z-10 flex items-center justify-center h-full">
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-8 shadow-lg">
        <h2 className="text-2xl font-bold text-slate-900">Higher Opacity Wave</h2>
        <p className="text-slate-600 mt-2">More visible wave animation</p>
      </div>
    </div>
  </div>
);

export const DarkBackground = () => (
  <div className="relative w-full h-[400px]">
    <WaveBackground
      className="absolute inset-0 w-full h-full overflow-hidden bg-slate-900"
      fill="#3FBA8F"
      opacity={0.15}
    />
    <div className="relative z-10 flex items-center justify-center h-full">
      <h1 className="text-3xl font-bold text-white">Dark Mode Wave</h1>
    </div>
  </div>
);
