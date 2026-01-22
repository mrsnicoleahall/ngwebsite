import React from 'react';
import CallToAction from '@/components/CallToAction';

export default {
  title: 'Components/CallToAction',
  component: CallToAction,
  parameters: {
    layout: 'centered',
  },
};

export const Default = () => <CallToAction />;

export const InContext = () => (
  <div className="max-w-2xl p-8 bg-white rounded-xl border border-slate-200">
    <CallToAction />
    <p className="mt-4 text-slate-600">
      We help teams collaborate seamlessly across time zones and locations.
    </p>
  </div>
);

export const OnDarkBackground = () => (
  <div className="bg-slate-900 p-12 rounded-xl">
    <h1 className="text-xl font-bold text-brand-primary leading-8 w-full">
      Let's turn your ideas into reality
    </h1>
    <p className="mt-4 text-slate-300">
      Experience the future of virtual workplaces.
    </p>
  </div>
);
