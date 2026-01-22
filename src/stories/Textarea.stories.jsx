import React from 'react';
import { Textarea } from '@/components/ui/textarea';

export default {
  title: 'UI/Textarea',
  component: Textarea,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
    rows: { control: 'number' },
  },
};

export const Default = {
  args: {
    placeholder: 'Enter your message...',
  },
};

export const WithLabel = () => (
  <div className="space-y-2 w-96">
    <label htmlFor="message" className="text-sm font-medium text-slate-900">
      Message
    </label>
    <Textarea id="message" placeholder="Type your message here..." />
  </div>
);

export const WithHelperText = () => (
  <div className="space-y-2 w-96">
    <label htmlFor="bio" className="text-sm font-medium text-slate-900">
      Bio
    </label>
    <Textarea id="bio" placeholder="Tell us about yourself..." />
    <p className="text-xs text-slate-500">Max 500 characters</p>
  </div>
);

export const WithCharacterCount = () => {
  const [value, setValue] = React.useState('');
  const maxLength = 280;

  return (
    <div className="space-y-2 w-96">
      <label htmlFor="tweet" className="text-sm font-medium text-slate-900">
        Your Message
      </label>
      <Textarea
        id="tweet"
        placeholder="What's on your mind?"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        maxLength={maxLength}
      />
      <div className="flex justify-end">
        <span className={`text-xs ${value.length >= maxLength ? 'text-red-500' : 'text-slate-500'}`}>
          {value.length}/{maxLength}
        </span>
      </div>
    </div>
  );
};

export const WithError = () => (
  <div className="space-y-2 w-96">
    <label htmlFor="required-field" className="text-sm font-medium text-slate-900">
      Message <span className="text-red-500">*</span>
    </label>
    <Textarea
      id="required-field"
      placeholder="This field is required"
      className="border-red-500 focus-visible:ring-red-500"
    />
    <p className="text-xs text-red-500">This field is required</p>
  </div>
);

export const Disabled = {
  args: {
    placeholder: 'This textarea is disabled',
    disabled: true,
  },
};

export const CustomHeight = () => (
  <div className="space-y-4 w-96">
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-900">Small (2 rows)</label>
      <Textarea placeholder="Small textarea" className="min-h-[60px]" />
    </div>
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-900">Medium (4 rows)</label>
      <Textarea placeholder="Medium textarea" className="min-h-[100px]" />
    </div>
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-900">Large (8 rows)</label>
      <Textarea placeholder="Large textarea" className="min-h-[200px]" />
    </div>
  </div>
);

export const WithContent = {
  args: {
    defaultValue: 'This is a textarea with some pre-filled content. You can edit this text or clear it to start fresh.',
  },
};
