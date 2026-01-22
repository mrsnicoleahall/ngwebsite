import React from 'react';
import FrictionRemovalAnimation from '@/components/FrictionRemovalAnimation';

export default {
  title: 'Components/FrictionRemovalAnimation',
  component: FrictionRemovalAnimation,
  parameters: {
    layout: 'padded',
  },
};

export const Default = () => <FrictionRemovalAnimation />;

export const InSection = () => (
  <div className="max-w-6xl mx-auto py-12">
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold text-slate-900 mb-4">
        From Fragmented to Unified
      </h2>
      <p className="text-lg text-slate-600 max-w-2xl mx-auto">
        See how NexGen transforms disconnected tools into a seamless unified platform
      </p>
    </div>
    <FrictionRemovalAnimation />
  </div>
);
