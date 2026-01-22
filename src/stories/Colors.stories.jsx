/**
 * NexGen Brand Colors
 * Visual documentation of the design system color palette
 */
export default {
  title: 'Design System/Colors',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'The NexGen Virtual Workplace color palette. These colors form the foundation of our visual identity.'
      }
    }
  }
};

const ColorSwatch = ({ name, hex, tailwind, description }) => (
  <div className="flex items-center gap-4 p-4 rounded-lg bg-slate-800/50 border border-slate-700">
    <div
      className="w-16 h-16 rounded-lg shadow-lg border border-slate-600"
      style={{ backgroundColor: hex }}
    />
    <div className="flex-1">
      <h3 className="text-white font-semibold">{name}</h3>
      <p className="text-slate-400 text-sm">{hex}</p>
      <code className="text-emerald-400 text-xs">{tailwind}</code>
      {description && <p className="text-slate-500 text-xs mt-1">{description}</p>}
    </div>
  </div>
);

const ColorSection = ({ title, children }) => (
  <div className="mb-8">
    <h2 className="text-xl font-bold text-white mb-4 border-b border-slate-700 pb-2">{title}</h2>
    <div className="grid gap-4 md:grid-cols-2">{children}</div>
  </div>
);

export const BrandColors = {
  render: () => (
    <div className="p-6 max-w-4xl">
      <ColorSection title="Primary Brand Colors">
        <ColorSwatch
          name="Primary Green"
          hex="#3FBA8F"
          tailwind="bg-emerald-500"
          description="Main brand color - used for key UI elements, links, and success states"
        />
        <ColorSwatch
          name="Accent Orange"
          hex="#F5A25D"
          tailwind="bg-orange-500"
          description="CTA buttons, highlights, and attention-grabbing elements"
        />
        <ColorSwatch
          name="Secondary Blue"
          hex="#1E3A5F"
          tailwind="bg-slate-800"
          description="Professional backgrounds, headers, and secondary elements"
        />
        <ColorSwatch
          name="Dark Slate"
          hex="#0F172A"
          tailwind="bg-slate-900"
          description="Primary background color, deep contrast areas"
        />
      </ColorSection>

      <ColorSection title="Neutral Colors">
        <ColorSwatch name="White" hex="#FFFFFF" tailwind="text-white" description="Text on dark backgrounds" />
        <ColorSwatch name="Slate 50" hex="#F8FAFC" tailwind="bg-slate-50" description="Light backgrounds" />
        <ColorSwatch name="Slate 200" hex="#E2E8F0" tailwind="bg-slate-200" description="Borders, dividers" />
        <ColorSwatch name="Slate 500" hex="#64748B" tailwind="text-slate-500" description="Secondary text" />
      </ColorSection>

      <ColorSection title="Status Colors">
        <ColorSwatch name="Success" hex="#22C55E" tailwind="text-green-500" description="Success messages, confirmations" />
        <ColorSwatch name="Error" hex="#EF4444" tailwind="text-red-500" description="Error states, warnings" />
        <ColorSwatch name="Warning" hex="#F59E0B" tailwind="text-amber-500" description="Warning messages" />
        <ColorSwatch name="Info" hex="#3B82F6" tailwind="text-blue-500" description="Informational content" />
      </ColorSection>
    </div>
  )
};

export const Gradients = {
  render: () => (
    <div className="p-6 max-w-4xl">
      <h2 className="text-xl font-bold text-white mb-4 border-b border-slate-700 pb-2">Brand Gradients</h2>
      <div className="grid gap-6">
        <div className="rounded-xl overflow-hidden">
          <div className="h-24 bg-gradient-to-r from-emerald-500 to-orange-500" />
          <div className="p-4 bg-slate-800">
            <h3 className="text-white font-semibold">Brand Horizontal</h3>
            <code className="text-slate-400 text-sm">from-emerald-500 to-orange-500</code>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden">
          <div className="h-24 bg-gradient-to-b from-slate-900 via-slate-800 to-emerald-900/30" />
          <div className="p-4 bg-slate-800">
            <h3 className="text-white font-semibold">Hero Overlay</h3>
            <code className="text-slate-400 text-sm">from-slate-900 via-slate-800 to-emerald-900/30</code>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden">
          <div className="h-24 bg-gradient-to-br from-slate-800 to-slate-900" />
          <div className="p-4 bg-slate-800">
            <h3 className="text-white font-semibold">Dark Depth</h3>
            <code className="text-slate-400 text-sm">from-slate-800 to-slate-900</code>
          </div>
        </div>
      </div>
    </div>
  )
};
