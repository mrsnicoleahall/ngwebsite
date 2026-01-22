import React from 'react';
import AnimatedHeroBackground from '@/components/AnimatedHeroBackground';

export default {
  title: 'Components/AnimatedHeroBackground',
  component: AnimatedHeroBackground,
  parameters: {
    layout: 'fullscreen',
  },
};

export const Default = () => (
  <div className="relative w-full h-[500px]">
    <AnimatedHeroBackground />
    <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
      <h1 className="text-4xl font-bold text-slate-900 mb-4">
        Welcome to NexGen
      </h1>
      <p className="text-xl text-slate-600 max-w-2xl">
        Build workplaces that cultivate real-time communication, community, collaboration, and culture.
      </p>
    </div>
  </div>
);

export const WithCard = () => (
  <div className="relative w-full h-[600px]">
    <AnimatedHeroBackground />
    <div className="relative z-10 flex items-center justify-center h-full px-4">
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 max-w-md shadow-xl border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Get Started Today</h2>
        <p className="text-slate-600 mb-6">
          Join thousands of teams already using NexGen Virtual Workplace to stay connected.
        </p>
        <button className="w-full bg-brand-primary text-white py-3 rounded-xl font-medium hover:bg-brand-primary/90 transition-colors">
          Start Free Trial
        </button>
      </div>
    </div>
  </div>
);
