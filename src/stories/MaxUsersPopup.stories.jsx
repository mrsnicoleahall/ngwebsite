import React, { useState } from 'react';
import { MemoryRouter } from 'react-router-dom';
import MaxUsersPopup from '@/components/MaxUsersPopup';
import { Button } from '@/components/ui/button';

export default {
  title: 'Components/MaxUsersPopup',
  component: MaxUsersPopup,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
};

export const Default = () => (
  <div className="relative w-[500px] h-[300px] flex items-start justify-center pt-4">
    <MaxUsersPopup isOpen={true} maxValue={500} onClose={() => {}} />
  </div>
);

export const WithDifferentMaxValues = () => (
  <div className="space-y-8">
    <div className="relative w-[500px] h-[250px] flex items-start justify-center pt-4">
      <MaxUsersPopup isOpen={true} maxValue={100} onClose={() => {}} />
    </div>
    <div className="relative w-[500px] h-[250px] flex items-start justify-center pt-4">
      <MaxUsersPopup isOpen={true} maxValue={250} onClose={() => {}} />
    </div>
    <div className="relative w-[500px] h-[250px] flex items-start justify-center pt-4">
      <MaxUsersPopup isOpen={true} maxValue={1000} onClose={() => {}} />
    </div>
  </div>
);

export const Interactive = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-[500px] h-[350px] flex flex-col items-center pt-4">
      <Button onClick={() => setIsOpen(true)} className="mb-4">
        Show Popup
      </Button>
      <div className="relative w-full">
        <MaxUsersPopup isOpen={isOpen} maxValue={500} onClose={() => setIsOpen(false)} />
      </div>
    </div>
  );
};

export const InPricingContext = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="bg-slate-100 p-8 rounded-xl">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-slate-900">Select Number of Users</h3>
        <p className="text-slate-600">Use the slider to choose your team size</p>
      </div>

      <div className="relative bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <span className="text-slate-600">Team Size</span>
          <span className="text-2xl font-bold text-slate-900">500 users</span>
        </div>
        <input
          type="range"
          min="1"
          max="500"
          value="500"
          className="w-full"
          readOnly
        />
        <div className="flex justify-between text-xs text-slate-400 mt-1">
          <span>1</span>
          <span>500</span>
        </div>

        <MaxUsersPopup isOpen={isOpen} maxValue={500} onClose={() => setIsOpen(false)} />
      </div>
    </div>
  );
};
