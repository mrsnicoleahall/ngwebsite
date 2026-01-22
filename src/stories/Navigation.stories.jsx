import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import Navigation from '@/components/Navigation';

export default {
  title: 'Layout/Navigation',
  component: Navigation,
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

export const Default = () => <Navigation />;

export const OnHomePage = () => (
  <MemoryRouter initialEntries={['/']}>
    <Navigation />
    <div className="p-8">
      <p className="text-slate-600">Navigation with Home active</p>
    </div>
  </MemoryRouter>
);

export const OnAboutPage = () => (
  <MemoryRouter initialEntries={['/about']}>
    <Navigation />
    <div className="p-8">
      <p className="text-slate-600">Navigation with About active</p>
    </div>
  </MemoryRouter>
);

export const OnSolutionsPage = () => (
  <MemoryRouter initialEntries={['/solutions']}>
    <Navigation />
    <div className="p-8">
      <p className="text-slate-600">Navigation with Solutions active (dropdown)</p>
    </div>
  </MemoryRouter>
);

export const WithPageContent = () => (
  <div className="min-h-screen bg-slate-50">
    <Navigation />
    <main className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-slate-900 mb-6">Page Title</h1>
      <p className="text-lg text-slate-600 mb-8">
        This shows how the navigation appears at the top of a typical page layout.
      </p>
      <div className="grid md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-xl p-6 border border-slate-200">
            <h3 className="font-semibold text-slate-900 mb-2">Card {i}</h3>
            <p className="text-sm text-slate-500">Sample content card</p>
          </div>
        ))}
      </div>
    </main>
  </div>
);
