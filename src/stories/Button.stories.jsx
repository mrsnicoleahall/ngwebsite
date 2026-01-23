import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Download, Mail, Plus, Trash2, Settings, Loader2 } from 'lucide-react';

export default {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Button component with multiple variants based on the NexGen design system.'
      }
    }
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
      description: 'The visual style of the button'
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg', 'icon'],
      description: 'The size of the button'
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the button is disabled'
    },
    children: {
      control: 'text',
      description: 'Button label'
    }
  },
};

export const Default = {
  args: {
    children: 'Button',
  },
};

export const AllVariants = () => (
  <div className="flex flex-wrap gap-4">
    <Button variant="default">Default</Button>
    <Button variant="destructive">Destructive</Button>
    <Button variant="outline">Outline</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="link">Link</Button>
  </div>
);

export const AllSizes = () => (
  <div className="flex flex-wrap items-center gap-4">
    <Button size="sm">Small</Button>
    <Button size="default">Default</Button>
    <Button size="lg">Large</Button>
    <Button size="icon">
      <Plus className="h-4 w-4" />
    </Button>
  </div>
);

export const WithIcons = () => (
  <div className="flex flex-wrap gap-4">
    <Button>
      <Mail className="mr-2 h-4 w-4" /> Login with Email
    </Button>
    <Button variant="outline">
      <Download className="mr-2 h-4 w-4" /> Download
    </Button>
    <Button>
      Continue <ArrowRight className="ml-2 h-4 w-4" />
    </Button>
    <Button variant="destructive">
      <Trash2 className="mr-2 h-4 w-4" /> Delete
    </Button>
  </div>
);

export const IconButtons = () => (
  <div className="flex gap-4">
    <Button size="icon" variant="default">
      <Plus className="h-4 w-4" />
    </Button>
    <Button size="icon" variant="outline">
      <Settings className="h-4 w-4" />
    </Button>
    <Button size="icon" variant="ghost">
      <Mail className="h-4 w-4" />
    </Button>
    <Button size="icon" variant="destructive">
      <Trash2 className="h-4 w-4" />
    </Button>
  </div>
);

export const Loading = () => (
  <div className="flex gap-4">
    <Button disabled>
      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      Please wait
    </Button>
    <Button variant="outline" disabled>
      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      Loading...
    </Button>
  </div>
);

export const Disabled = () => (
  <div className="flex flex-wrap gap-4">
    <Button disabled>Disabled</Button>
    <Button variant="outline" disabled>Outline Disabled</Button>
    <Button variant="secondary" disabled>Secondary Disabled</Button>
    <Button variant="destructive" disabled>Destructive Disabled</Button>
  </div>
);

export const BrandCTA = () => (
  <div className="flex flex-wrap gap-4">
    <Button className="bg-brand-primary hover:bg-brand-primary/90 text-white">
      Get Started <ArrowRight className="ml-2 h-4 w-4" />
    </Button>
    <Button className="bg-[#F5A25D] hover:bg-[#d98a48] text-white border-none">
      Book a Demo <ArrowRight className="ml-2 h-4 w-4" />
    </Button>
    <Button className="bg-brand-secondary hover:bg-brand-secondary/90 text-white">
      Learn More
    </Button>
  </div>
);

export const ButtonGroup = () => (
  <div className="inline-flex rounded-xl border border-slate-200 overflow-hidden bg-white">
    <Button variant="ghost" className="rounded-none border-r border-slate-200 text-slate-700 hover:bg-slate-50">
      Day
    </Button>
    <Button variant="ghost" className="rounded-none border-r border-slate-200 bg-slate-100 text-slate-900">
      Week
    </Button>
    <Button variant="ghost" className="rounded-none text-slate-700 hover:bg-slate-50">
      Month
    </Button>
  </div>
);

export const GradientButtons = () => (
  <div className="flex flex-wrap gap-4">
    <Button className="bg-gradient-to-r from-brand-primary to-brand-accent text-white border-none hover:opacity-90">
      Primary Gradient <ArrowRight className="ml-2 h-4 w-4" />
    </Button>
    <Button className="bg-gradient-to-r from-brand-secondary to-brand-primary text-white border-none hover:opacity-90">
      Secondary Gradient
    </Button>
    <Button className="bg-gradient-to-br from-slate-900 to-slate-700 text-white border-none hover:opacity-90">
      Dark Gradient
    </Button>
  </div>
);

export const FullWidth = () => (
  <div className="w-96 space-y-4">
    <Button className="w-full">Full Width Button</Button>
    <Button variant="outline" className="w-full">
      Full Width Outline
    </Button>
  </div>
);
