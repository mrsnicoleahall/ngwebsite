export default {
  title: 'Brand/Gradients',
  parameters: {
    layout: 'padded',
  },
};

const gradients = [
  {
    name: 'Brand Horizontal',
    class: 'bg-gradient-to-r from-[#3FBA8F] to-[#F5A25D]',
    usage: 'Text clips, primary button hovers, progress bars.',
  },
  {
    name: 'Hero Overlay',
    class: 'bg-gradient-to-br from-slate-900 via-slate-800 to-[#3FBA8F]/20',
    usage: 'Hero section backgrounds behind images.',
  },
  {
    name: 'Subtle Glow',
    class: 'bg-gradient-to-br from-[#3FBA8F]/10 via-transparent to-[#F5A25D]/10',
    usage: 'Card backgrounds, decorative blobs.',
  },
  {
    name: 'Dark Depth',
    class: 'bg-gradient-to-b from-slate-900 to-slate-800',
    usage: 'Footer backgrounds, dark section backgrounds.',
  },
  {
    name: 'Primary to Secondary',
    class: 'bg-gradient-to-r from-[#3FBA8F] to-[#1E3A5F]',
    usage: 'Alternative brand gradient for variety.',
  },
  {
    name: 'Warm Accent',
    class: 'bg-gradient-to-r from-[#F5A25D] to-[#F76E23]',
    usage: 'CTA highlights, attention-grabbing elements.',
  },
];

// Solution-specific gradients from /solutions page
const solutionGradients = [
  {
    name: 'SMB Solutions',
    class: 'bg-gradient-to-r from-brand-primary to-orange-400',
    css: 'bg-gradient-to-r from-[#3FBA8F] to-[#fb923c]',
    usage: 'SMB Solutions page - icons, buttons, accents, hero overlays.',
  },
  {
    name: 'Enterprise Solutions',
    class: 'bg-gradient-to-r from-brand-secondary to-blue-500',
    css: 'bg-gradient-to-r from-[#1E3A5F] to-[#3b82f6]',
    usage: 'Enterprise Solutions page - professional, corporate feel.',
  },
  {
    name: 'BPO Solutions',
    class: 'bg-gradient-to-r from-brand-tertiary to-purple-400',
    css: 'bg-gradient-to-r from-[#8B5CF6] to-[#a78bfa]',
    usage: 'BPO Solutions page - call center operations theme.',
  },
  {
    name: 'CCaaS Solutions',
    class: 'bg-gradient-to-r from-brand-accent to-cyan-400',
    css: 'bg-gradient-to-r from-[#F76E23] to-[#22d3ee]',
    usage: 'CCaaS Solutions page - contact center technology.',
  },
  {
    name: 'Webex Integration',
    class: 'bg-gradient-to-r from-brand-warm to-amber-400',
    css: 'bg-gradient-to-r from-[#D4A574] to-[#fbbf24]',
    usage: 'Webex integration features and partnerships.',
  },
];

export const AllGradients = () => (
  <div className="space-y-8">
    <div>
      <h2 className="text-2xl font-bold text-slate-900 mb-2">Brand Gradients</h2>
      <p className="text-slate-600 mb-6">
        Official gradient combinations for the NexGen design system.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      {gradients.map((gradient, idx) => (
        <div key={idx} className="rounded-xl overflow-hidden border border-slate-200 bg-white">
          <div className={`h-32 ${gradient.class}`} />
          <div className="p-4">
            <h3 className="font-semibold text-slate-900">{gradient.name}</h3>
            <p className="text-sm text-slate-500 mt-1">{gradient.usage}</p>
            <code className="text-xs bg-slate-100 px-2 py-1 rounded mt-2 block text-slate-600 overflow-x-auto">
              {gradient.class}
            </code>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const SolutionGradients = () => (
  <div className="space-y-8">
    <div>
      <h2 className="text-2xl font-bold text-slate-900 mb-2">Solution Page Gradients</h2>
      <p className="text-slate-600 mb-6">
        Each solution vertical has its own gradient theme for visual consistency across the /solutions page and individual solution pages.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      {solutionGradients.map((gradient, idx) => (
        <div key={idx} className="rounded-xl overflow-hidden border border-slate-200 bg-white">
          <div className={`h-32 ${gradient.css}`} />
          <div className="p-4">
            <h3 className="font-semibold text-slate-900">{gradient.name}</h3>
            <p className="text-sm text-slate-500 mt-1">{gradient.usage}</p>
            <code className="text-xs bg-slate-100 px-2 py-1 rounded mt-2 block text-slate-600 overflow-x-auto">
              {gradient.class}
            </code>
          </div>
        </div>
      ))}
    </div>

    <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
      <h4 className="font-medium text-amber-800 mb-2">Usage Guidelines</h4>
      <ul className="text-sm text-amber-700 list-disc list-inside space-y-1">
        <li>Use the matching gradient on icons, buttons, and section backgrounds</li>
        <li>Hero text clips should use the solution's gradient</li>
        <li>CTA buttons can use the gradient or the brand accent color</li>
        <li>Maintain consistency between /solutions cards and individual pages</li>
      </ul>
    </div>
  </div>
);

export const TextGradients = () => (
  <div className="space-y-8 p-8 bg-white rounded-xl border border-slate-200">
    <h2 className="text-2xl font-bold text-slate-900 mb-6">Gradient Text</h2>

    <div className="space-y-6">
      <div>
        <h3 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#3FBA8F] to-[#F5A25D]">
          Primary Brand Gradient
        </h3>
        <code className="text-xs bg-slate-100 px-2 py-1 rounded mt-2 inline-block text-slate-600">
          text-transparent bg-clip-text bg-gradient-to-r from-[#3FBA8F] to-[#F5A25D]
        </code>
      </div>

      <div>
        <h3 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#1E3A5F] to-[#3FBA8F]">
          Secondary to Primary
        </h3>
        <code className="text-xs bg-slate-100 px-2 py-1 rounded mt-2 inline-block text-slate-600">
          text-transparent bg-clip-text bg-gradient-to-r from-[#1E3A5F] to-[#3FBA8F]
        </code>
      </div>

      <div>
        <h3 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#F5A25D] to-[#F76E23]">
          Warm Accent Gradient
        </h3>
        <code className="text-xs bg-slate-100 px-2 py-1 rounded mt-2 inline-block text-slate-600">
          text-transparent bg-clip-text bg-gradient-to-r from-[#F5A25D] to-[#F76E23]
        </code>
      </div>
    </div>
  </div>
);

export const GradientBackgrounds = () => (
  <div className="space-y-8">
    <h2 className="text-2xl font-bold text-slate-900 mb-6">Background Applications</h2>

    <div className="space-y-6">
      {/* Hero Style */}
      <div className="relative h-64 rounded-xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-[#3FBA8F]/20" />
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-white mb-2">Hero Section Style</h3>
            <p className="text-slate-300">Dark gradient with brand accent</p>
          </div>
        </div>
      </div>

      {/* Subtle Card Background */}
      <div className="relative h-48 rounded-xl overflow-hidden border border-slate-200">
        <div className="absolute inset-0 bg-gradient-to-br from-[#3FBA8F]/5 via-transparent to-[#F5A25D]/5" />
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Subtle Glow Card</h3>
            <p className="text-slate-600">Light gradient for card backgrounds</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative h-48 rounded-xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#3FBA8F] to-[#F5A25D]" />
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-2">CTA Section</h3>
            <p className="text-white/90">Full brand gradient for call-to-action areas</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const GradientBorders = () => (
  <div className="space-y-8 p-8">
    <h2 className="text-2xl font-bold text-slate-900 mb-6">Gradient Borders</h2>

    <div className="grid md:grid-cols-3 gap-6">
      <div className="relative p-[2px] rounded-xl bg-gradient-to-r from-[#3FBA8F] to-[#F5A25D]">
        <div className="bg-white rounded-xl p-6">
          <h4 className="font-semibold text-slate-900">Card with Gradient Border</h4>
          <p className="text-sm text-slate-500 mt-2">
            Using a gradient background with inner white container.
          </p>
        </div>
      </div>

      <div className="relative p-[2px] rounded-xl bg-gradient-to-br from-[#1E3A5F] to-[#3FBA8F]">
        <div className="bg-white rounded-xl p-6">
          <h4 className="font-semibold text-slate-900">Secondary Gradient</h4>
          <p className="text-sm text-slate-500 mt-2">
            Blue to green gradient border variation.
          </p>
        </div>
      </div>

      <div className="relative p-[2px] rounded-xl bg-gradient-to-r from-[#F5A25D] to-[#F76E23]">
        <div className="bg-white rounded-xl p-6">
          <h4 className="font-semibold text-slate-900">Warm Accent Border</h4>
          <p className="text-sm text-slate-500 mt-2">
            Orange accent gradient for highlights.
          </p>
        </div>
      </div>
    </div>
  </div>
);

export const ProgressBars = () => (
  <div className="space-y-8 p-8 bg-white rounded-xl border border-slate-200">
    <h2 className="text-2xl font-bold text-slate-900 mb-6">Gradient Progress Bars</h2>

    <div className="space-y-6">
      <div>
        <div className="flex justify-between mb-2">
          <span className="text-sm font-medium text-slate-700">Brand Primary</span>
          <span className="text-sm text-slate-500">75%</span>
        </div>
        <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#3FBA8F] to-[#F5A25D]"
            style={{ width: '75%' }}
          />
        </div>
      </div>

      <div>
        <div className="flex justify-between mb-2">
          <span className="text-sm font-medium text-slate-700">Secondary</span>
          <span className="text-sm text-slate-500">50%</span>
        </div>
        <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#1E3A5F] to-[#3FBA8F]"
            style={{ width: '50%' }}
          />
        </div>
      </div>

      <div>
        <div className="flex justify-between mb-2">
          <span className="text-sm font-medium text-slate-700">Accent</span>
          <span className="text-sm text-slate-500">90%</span>
        </div>
        <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#F5A25D] to-[#F76E23]"
            style={{ width: '90%' }}
          />
        </div>
      </div>
    </div>
  </div>
);
