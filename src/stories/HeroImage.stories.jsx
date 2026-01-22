import React from 'react';
import HeroImage from '@/components/HeroImage';

export default {
  title: 'Components/HeroImage',
  component: HeroImage,
  parameters: {
    layout: 'centered',
  },
};

export const Default = () => <HeroImage />;

export const Sizes = () => (
  <div className="flex items-center gap-8">
    <div className="flex flex-col items-center gap-2">
      <div className="w-4 h-4">
        <HeroImage />
      </div>
      <span className="text-xs text-slate-500">16px</span>
    </div>
    <div className="flex flex-col items-center gap-2">
      <div className="w-8 h-8">
        <HeroImage />
      </div>
      <span className="text-xs text-slate-500">32px (Default)</span>
    </div>
    <div className="flex flex-col items-center gap-2">
      <div className="w-12 h-12">
        <HeroImage />
      </div>
      <span className="text-xs text-slate-500">48px</span>
    </div>
    <div className="flex flex-col items-center gap-2">
      <div className="w-16 h-16">
        <HeroImage />
      </div>
      <span className="text-xs text-slate-500">64px</span>
    </div>
  </div>
);

export const InContext = () => (
  <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-200">
    <HeroImage />
    <span className="text-lg font-semibold text-slate-900">NexGen Virtual Workplace</span>
  </div>
);

export const OnDarkBackground = () => (
  <div className="flex items-center gap-4 p-6 bg-slate-900 rounded-xl">
    <HeroImage />
    <span className="text-lg font-semibold text-white">Sparkles Icon on Dark</span>
  </div>
);
