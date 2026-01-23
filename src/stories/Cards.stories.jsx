import { ArrowRight, Check, Users, Zap, Shield, BarChart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default {
  title: 'Components/Cards',
  parameters: {
    layout: 'padded',
  },
};

export const BasicCard = () => (
  <div className="max-w-sm bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
    <h3 className="text-lg font-semibold text-slate-900 mb-2">Basic Card</h3>
    <p className="text-slate-600 text-sm">
      A simple card with border and subtle shadow for content containers.
    </p>
  </div>
);

export const FeatureCard = () => (
  <div className="max-w-sm bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
    <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center mb-4">
      <Zap className="w-6 h-6 text-brand-primary" />
    </div>
    <h3 className="text-lg font-semibold text-slate-900 mb-2">Feature Title</h3>
    <p className="text-slate-600 text-sm mb-4">
      Description of this amazing feature and how it helps users.
    </p>
    <Button variant="link" className="p-0 h-auto text-brand-primary">
      Learn more <ArrowRight className="ml-1 w-4 h-4" />
    </Button>
  </div>
);

export const PricingCard = () => (
  <div className="max-w-sm bg-white rounded-2xl border-2 border-brand-primary p-6 shadow-xl shadow-brand-primary/10 relative">
    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-primary text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
      Most Popular
    </div>
    <div className="text-center mb-6">
      <h3 className="text-xl font-bold text-slate-900">Professional</h3>
      <div className="mt-4">
        <span className="text-4xl font-bold text-slate-900">$25</span>
        <span className="text-slate-500">/user/mo</span>
      </div>
    </div>
    <ul className="space-y-3 mb-6">
      {['Up to 50 users', 'Advanced Layouts', 'Priority Support', 'Analytics'].map((feature, i) => (
        <li key={i} className="flex items-center text-sm text-slate-600">
          <Check className="w-4 h-4 text-brand-primary mr-2 flex-shrink-0" />
          {feature}
        </li>
      ))}
    </ul>
    <Button className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white">
      Get Started
    </Button>
  </div>
);

export const GradientBorderCard = () => (
  <div className="max-w-sm relative p-[2px] rounded-xl bg-gradient-to-r from-brand-primary to-brand-accent">
    <div className="bg-white rounded-xl p-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-2">Gradient Border</h3>
      <p className="text-slate-600 text-sm">
        A card with a gradient border effect using background technique.
      </p>
    </div>
  </div>
);

export const DarkCard = () => (
  <div className="max-w-sm bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-6 text-white">
    <div className="w-12 h-12 rounded-xl bg-brand-primary/20 flex items-center justify-center mb-4">
      <Shield className="w-6 h-6 text-brand-primary" />
    </div>
    <h3 className="text-lg font-semibold mb-2">Dark Card</h3>
    <p className="text-slate-300 text-sm mb-4">
      A dark themed card for sections with dark backgrounds.
    </p>
    <Button className="bg-white/10 text-white hover:bg-white/20 border border-white/10">
      Learn More
    </Button>
  </div>
);

export const StatsCard = () => (
  <div className="max-w-sm bg-white rounded-xl border border-slate-200 p-6">
    <div className="flex items-center justify-between mb-4">
      <span className="text-sm font-medium text-slate-500">Total Users</span>
      <Users className="w-5 h-5 text-slate-400" />
    </div>
    <div className="text-3xl font-bold text-slate-900 mb-1">12,345</div>
    <div className="flex items-center text-sm">
      <span className="text-green-500 font-medium">+12.5%</span>
      <span className="text-slate-500 ml-1">from last month</span>
    </div>
  </div>
);

export const CardGrid = () => (
  <div className="grid md:grid-cols-3 gap-6">
    {[
      { icon: Zap, title: 'Fast', desc: 'Lightning quick performance' },
      { icon: Shield, title: 'Secure', desc: 'Enterprise-grade security' },
      { icon: BarChart, title: 'Analytics', desc: 'Real-time insights' },
    ].map((item, i) => (
      <div key={i} className="bg-white rounded-xl border border-slate-200 p-6 hover:border-brand-primary/50 hover:shadow-lg transition-all">
        <div className="w-10 h-10 rounded-lg bg-brand-primary/10 flex items-center justify-center mb-4">
          <item.icon className="w-5 h-5 text-brand-primary" />
        </div>
        <h3 className="font-semibold text-slate-900 mb-1">{item.title}</h3>
        <p className="text-sm text-slate-500">{item.desc}</p>
      </div>
    ))}
  </div>
);

export const TestimonialCard = () => (
  <div className="max-w-md bg-white rounded-xl border border-slate-200 p-6">
    <div className="flex items-center gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
        </svg>
      ))}
    </div>
    <p className="text-slate-600 mb-4 italic">
      "NexGen has transformed how our team collaborates. The virtual workspace feels natural and keeps everyone connected."
    </p>
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-brand-primary/20 flex items-center justify-center">
        <span className="text-brand-primary font-semibold">JD</span>
      </div>
      <div>
        <div className="font-medium text-slate-900">Jane Doe</div>
        <div className="text-sm text-slate-500">CEO at TechCorp</div>
      </div>
    </div>
  </div>
);
