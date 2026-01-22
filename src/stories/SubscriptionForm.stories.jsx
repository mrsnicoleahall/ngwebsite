import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import SubscriptionForm from '@/components/SubscriptionForm';
import { Toaster } from '@/components/ui/toaster';

export default {
  title: 'Components/SubscriptionForm',
  component: SubscriptionForm,
  parameters: {
    layout: 'padded',
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
        <Toaster />
      </MemoryRouter>
    ),
  ],
};

export const Default = () => <SubscriptionForm />;

export const InPricingSection = () => (
  <div className="bg-slate-50 min-h-screen py-16">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          Choose Your Plan
        </h1>
        <p className="text-xl text-slate-600">
          Select the perfect plan for your team and get started today
        </p>
      </div>
      <SubscriptionForm />
    </div>
  </div>
);
