import React from 'react';
import { Input } from '@/components/ui/input';
import { Search, Mail, Lock, User, Phone } from 'lucide-react';

export default {
  title: 'UI/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'tel', 'search', 'url'],
    },
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
};

export const Default = {
  args: {
    placeholder: 'Enter text...',
  },
};

export const WithLabel = () => (
  <div className="space-y-2 w-80">
    <label htmlFor="email" className="text-sm font-medium text-slate-900">
      Email Address
    </label>
    <Input id="email" type="email" placeholder="you@example.com" />
  </div>
);

export const WithHelperText = () => (
  <div className="space-y-2 w-80">
    <label htmlFor="password" className="text-sm font-medium text-slate-900">
      Password
    </label>
    <Input id="password" type="password" placeholder="Enter password" />
    <p className="text-xs text-slate-500">Must be at least 8 characters</p>
  </div>
);

export const WithError = () => (
  <div className="space-y-2 w-80">
    <label htmlFor="email-error" className="text-sm font-medium text-slate-900">
      Email Address
    </label>
    <Input
      id="email-error"
      type="email"
      placeholder="you@example.com"
      className="border-red-500 focus-visible:ring-red-500"
      defaultValue="invalid-email"
    />
    <p className="text-xs text-red-500">Please enter a valid email address</p>
  </div>
);

export const Disabled = {
  args: {
    placeholder: 'Disabled input',
    disabled: true,
  },
};

export const WithIcon = () => (
  <div className="space-y-4 w-80">
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
      <Input placeholder="Search..." className="pl-10" />
    </div>
    <div className="relative">
      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
      <Input type="email" placeholder="Email" className="pl-10" />
    </div>
    <div className="relative">
      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
      <Input type="password" placeholder="Password" className="pl-10" />
    </div>
  </div>
);

export const Types = () => (
  <div className="space-y-4 w-80">
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-900">Text</label>
      <Input type="text" placeholder="Text input" />
    </div>
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-900">Email</label>
      <Input type="email" placeholder="email@example.com" />
    </div>
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-900">Password</label>
      <Input type="password" placeholder="Password" />
    </div>
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-900">Number</label>
      <Input type="number" placeholder="0" />
    </div>
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-900">Phone</label>
      <Input type="tel" placeholder="+1 (555) 000-0000" />
    </div>
  </div>
);

export const FormExample = () => (
  <form className="space-y-4 w-96 p-6 bg-white rounded-xl border border-slate-200">
    <h3 className="text-lg font-semibold text-slate-900">Contact Form</h3>

    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">First Name</label>
        <Input placeholder="John" />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">Last Name</label>
        <Input placeholder="Doe" />
      </div>
    </div>

    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-700">Email</label>
      <Input type="email" placeholder="john@company.com" />
    </div>

    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-700">Phone</label>
      <Input type="tel" placeholder="+1 (555) 000-0000" />
    </div>
  </form>
);
