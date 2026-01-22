
import { cn } from '@/lib/utils';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import React from 'react';

const buttonVariants = cva(
  'relative inline-flex items-center justify-center rounded-xl text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 overflow-hidden group isolate',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:text-white',
        destructive: 'bg-destructive text-destructive-foreground hover:text-white',
        outline: 'border border-input bg-background hover:text-accent-foreground',
        secondary: 'bg-secondary text-secondary-foreground hover:text-white',
        ghost: 'hover:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-xl px-3',
        lg: 'h-11 rounded-xl px-8',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

const Button = React.forwardRef(({ className, variant, size, asChild = false, children, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button';
  
  // Define hover colors based on variant
  // This helps ensure the fill color contrasts correctly or matches the theme
  const getHoverColor = (v) => {
    switch (v) {
      case 'default': return 'after:bg-primary/90'; // Darker/Lighter shade of primary
      case 'destructive': return 'after:bg-red-600';
      case 'outline': return 'after:bg-accent';
      case 'secondary': return 'after:bg-secondary/80';
      case 'ghost': return 'after:bg-accent';
      case 'link': return ''; // Link usually doesn't need fill, just underline
      default: return 'after:bg-white/20'; // Fallback
    }
  };

  const hoverClass = variant !== 'link' 
    ? `after:absolute after:inset-0 after:z-[-1] after:w-full after:h-full after:bg-white/20 after:translate-x-[-100%] hover:after:translate-x-0 after:transition-transform after:duration-500 after:ease-out`
    : '';

  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }), hoverClass)}
      ref={ref}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </Comp>
  );
});
Button.displayName = 'Button';

export { Button, buttonVariants };
