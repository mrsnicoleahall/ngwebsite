import { Button } from '../components/ui/button';

/**
 * Primary UI component for user interaction
 * Based on the NexGen design system
 */
export default {
  title: 'Components/Button',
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
      control: { type: 'select' },
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
      description: 'The visual style of the button'
    },
    size: {
      control: { type: 'select' },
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
  }
};

// Primary CTA Button (Orange)
export const Primary = {
  args: {
    children: 'Get Started',
    className: 'bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-500/30'
  }
};

// Secondary Button (Green)
export const Secondary = {
  args: {
    children: 'Learn More',
    className: 'bg-emerald-500 hover:bg-emerald-600 text-white'
  }
};

// Outline Button
export const Outline = {
  args: {
    children: 'Contact Us',
    variant: 'outline',
    className: 'border-emerald-500 text-emerald-500 hover:bg-emerald-500 hover:text-white'
  }
};

// Ghost Button
export const Ghost = {
  args: {
    children: 'Cancel',
    variant: 'ghost',
    className: 'text-slate-300 hover:text-white hover:bg-slate-800'
  }
};

// Large Button
export const Large = {
  args: {
    children: 'Book a Demo',
    size: 'lg',
    className: 'bg-orange-500 hover:bg-orange-600 text-white text-lg px-8 py-4'
  }
};

// Small Button
export const Small = {
  args: {
    children: 'View Details',
    size: 'sm',
    className: 'bg-emerald-500 hover:bg-emerald-600 text-white'
  }
};

// Disabled State
export const Disabled = {
  args: {
    children: 'Disabled',
    disabled: true,
    className: 'bg-slate-600 text-slate-400 cursor-not-allowed'
  }
};

// Button Group Example
export const ButtonGroup = {
  render: () => (
    <div className="flex gap-4">
      <Button className="bg-orange-500 hover:bg-orange-600 text-white">
        Primary Action
      </Button>
      <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
        Secondary
      </Button>
      <Button variant="outline" className="border-slate-500 text-slate-300 hover:bg-slate-800">
        Cancel
      </Button>
    </div>
  )
};
