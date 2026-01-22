import React from 'react';
import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from '@/components/ui/toast';

export default {
  title: 'UI/Toast',
  component: Toast,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <ToastProvider>
        <div className="relative min-h-[300px] w-[400px]">
          <Story />
          <ToastViewport className="relative" />
        </div>
      </ToastProvider>
    ),
  ],
};

export const Default = () => (
  <Toast open={true} className="relative">
    <div className="grid gap-1">
      <ToastTitle>Notification</ToastTitle>
      <ToastDescription>This is a default toast message.</ToastDescription>
    </div>
    <ToastClose />
  </Toast>
);

export const Destructive = () => (
  <Toast open={true} variant="destructive" className="relative">
    <div className="grid gap-1">
      <ToastTitle>Error</ToastTitle>
      <ToastDescription>Something went wrong. Please try again.</ToastDescription>
    </div>
    <ToastClose />
  </Toast>
);

export const WithAction = () => (
  <Toast open={true} className="relative">
    <div className="grid gap-1">
      <ToastTitle>Message Sent</ToastTitle>
      <ToastDescription>Your message has been sent successfully.</ToastDescription>
    </div>
    <ToastAction altText="Undo">Undo</ToastAction>
    <ToastClose />
  </Toast>
);

export const AllVariants = () => (
  <div className="space-y-4">
    <Toast open={true} className="relative">
      <div className="grid gap-1">
        <ToastTitle>Success</ToastTitle>
        <ToastDescription>Your changes have been saved.</ToastDescription>
      </div>
      <ToastClose />
    </Toast>

    <Toast open={true} variant="destructive" className="relative">
      <div className="grid gap-1">
        <ToastTitle>Error</ToastTitle>
        <ToastDescription>Failed to save changes.</ToastDescription>
      </div>
      <ToastClose />
    </Toast>

    <Toast open={true} className="relative border-brand-primary bg-brand-primary/5">
      <div className="grid gap-1">
        <ToastTitle className="text-brand-primary">Info</ToastTitle>
        <ToastDescription>New features are available.</ToastDescription>
      </div>
      <ToastClose />
    </Toast>
  </div>
);

export const LongContent = () => (
  <Toast open={true} className="relative">
    <div className="grid gap-1">
      <ToastTitle>Subscription Updated</ToastTitle>
      <ToastDescription>
        Your subscription has been upgraded to the Professional plan. You now have access to advanced features including analytics dashboard, priority support, and meeting recordings.
      </ToastDescription>
    </div>
    <ToastAction altText="View details">View Details</ToastAction>
    <ToastClose />
  </Toast>
);
