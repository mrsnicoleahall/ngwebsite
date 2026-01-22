import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import Footer from '@/components/Footer';

export default {
  title: 'Layout/Footer',
  component: Footer,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
};

export const Default = () => <Footer />;

export const WithPageContent = () => (
  <div className="min-h-screen flex flex-col">
    <main className="flex-1 p-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Page Content</h1>
        <p className="text-slate-600">
          This demonstrates how the footer appears at the bottom of a page with content above it.
        </p>
      </div>
    </main>
    <Footer />
  </div>
);
