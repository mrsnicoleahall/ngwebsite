import React from 'react';
import LoadingSpinner from '@/components/LoadingSpinner';
import { Loader2 } from 'lucide-react';

export default {
  title: 'Components/LoadingSpinner',
  component: LoadingSpinner,
  parameters: {
    layout: 'fullscreen',
  },
};

export const Default = () => <LoadingSpinner />;

export const Sizes = () => (
  <div className="flex items-center gap-8 p-8">
    <div className="flex flex-col items-center gap-2">
      <Loader2 className="h-4 w-4 animate-spin text-teal-500" />
      <span className="text-xs text-slate-500">Small</span>
    </div>
    <div className="flex flex-col items-center gap-2">
      <Loader2 className="h-6 w-6 animate-spin text-teal-500" />
      <span className="text-xs text-slate-500">Medium</span>
    </div>
    <div className="flex flex-col items-center gap-2">
      <Loader2 className="h-10 w-10 animate-spin text-teal-500" />
      <span className="text-xs text-slate-500">Large (Default)</span>
    </div>
    <div className="flex flex-col items-center gap-2">
      <Loader2 className="h-16 w-16 animate-spin text-teal-500" />
      <span className="text-xs text-slate-500">X-Large</span>
    </div>
  </div>
);

export const Colors = () => (
  <div className="flex items-center gap-8 p-8">
    <div className="flex flex-col items-center gap-2">
      <Loader2 className="h-8 w-8 animate-spin text-brand-primary" />
      <span className="text-xs text-slate-500">Primary</span>
    </div>
    <div className="flex flex-col items-center gap-2">
      <Loader2 className="h-8 w-8 animate-spin text-brand-accent" />
      <span className="text-xs text-slate-500">Accent</span>
    </div>
    <div className="flex flex-col items-center gap-2">
      <Loader2 className="h-8 w-8 animate-spin text-brand-secondary" />
      <span className="text-xs text-slate-500">Secondary</span>
    </div>
    <div className="flex flex-col items-center gap-2">
      <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
      <span className="text-xs text-slate-500">Muted</span>
    </div>
  </div>
);

export const InContext = () => (
  <div className="p-8 space-y-8">
    <div className="bg-white rounded-xl border border-slate-200 p-8 flex items-center justify-center min-h-[200px]">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-brand-primary" />
        <span className="text-sm text-slate-500">Loading content...</span>
      </div>
    </div>

    <div className="bg-slate-900 rounded-xl p-8 flex items-center justify-center min-h-[200px]">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-brand-primary" />
        <span className="text-sm text-slate-400">Loading content...</span>
      </div>
    </div>
  </div>
);
