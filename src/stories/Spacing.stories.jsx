export default {
  title: 'Brand/Spacing',
  parameters: {
    layout: 'padded',
  },
};

const spacingScale = [
  { name: '0', value: '0px', class: 'w-0' },
  { name: '1', value: '4px', class: 'w-1' },
  { name: '2', value: '8px', class: 'w-2' },
  { name: '3', value: '12px', class: 'w-3' },
  { name: '4', value: '16px', class: 'w-4' },
  { name: '5', value: '20px', class: 'w-5' },
  { name: '6', value: '24px', class: 'w-6' },
  { name: '8', value: '32px', class: 'w-8' },
  { name: '10', value: '40px', class: 'w-10' },
  { name: '12', value: '48px', class: 'w-12' },
  { name: '16', value: '64px', class: 'w-16' },
  { name: '20', value: '80px', class: 'w-20' },
  { name: '24', value: '96px', class: 'w-24' },
];

const containerWidths = [
  { name: 'sm', value: '640px', desc: 'Small screens' },
  { name: 'md', value: '768px', desc: 'Medium screens' },
  { name: 'lg', value: '1024px', desc: 'Large screens' },
  { name: 'xl', value: '1280px', desc: 'Extra large screens' },
  { name: '2xl', value: '1400px', desc: 'Container max-width' },
  { name: 'max-w-7xl', value: '1280px', desc: 'Content max-width' },
];

export const SpacingScale = () => (
  <div className="space-y-8">
    <div>
      <h2 className="text-2xl font-bold text-slate-900 mb-2">Spacing Scale</h2>
      <p className="text-slate-600 mb-6">
        Tailwind's default spacing scale used throughout the design system.
      </p>
    </div>

    <div className="space-y-3">
      {spacingScale.map((space) => (
        <div key={space.name} className="flex items-center gap-4">
          <code className="w-16 text-sm text-slate-500">{space.name}</code>
          <div className={`h-6 bg-brand-primary rounded ${space.class}`} />
          <span className="text-sm text-slate-600">{space.value}</span>
        </div>
      ))}
    </div>
  </div>
);

export const Breakpoints = () => (
  <div className="space-y-8">
    <div>
      <h2 className="text-2xl font-bold text-slate-900 mb-2">Breakpoints</h2>
      <p className="text-slate-600 mb-6">
        Responsive breakpoints for different screen sizes.
      </p>
    </div>

    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200">
            <th className="text-left py-3 px-4 font-semibold text-slate-900">Breakpoint</th>
            <th className="text-left py-3 px-4 font-semibold text-slate-900">Min Width</th>
            <th className="text-left py-3 px-4 font-semibold text-slate-900">CSS</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-slate-100">
            <td className="py-3 px-4 font-medium text-slate-900">sm</td>
            <td className="py-3 px-4 text-slate-600">640px</td>
            <td className="py-3 px-4"><code className="text-xs bg-slate-100 px-2 py-1 rounded">@media (min-width: 640px)</code></td>
          </tr>
          <tr className="border-b border-slate-100">
            <td className="py-3 px-4 font-medium text-slate-900">md</td>
            <td className="py-3 px-4 text-slate-600">768px</td>
            <td className="py-3 px-4"><code className="text-xs bg-slate-100 px-2 py-1 rounded">@media (min-width: 768px)</code></td>
          </tr>
          <tr className="border-b border-slate-100">
            <td className="py-3 px-4 font-medium text-slate-900">lg</td>
            <td className="py-3 px-4 text-slate-600">1024px</td>
            <td className="py-3 px-4"><code className="text-xs bg-slate-100 px-2 py-1 rounded">@media (min-width: 1024px)</code></td>
          </tr>
          <tr className="border-b border-slate-100">
            <td className="py-3 px-4 font-medium text-slate-900">xl</td>
            <td className="py-3 px-4 text-slate-600">1280px</td>
            <td className="py-3 px-4"><code className="text-xs bg-slate-100 px-2 py-1 rounded">@media (min-width: 1280px)</code></td>
          </tr>
          <tr>
            <td className="py-3 px-4 font-medium text-slate-900">2xl</td>
            <td className="py-3 px-4 text-slate-600">1536px</td>
            <td className="py-3 px-4"><code className="text-xs bg-slate-100 px-2 py-1 rounded">@media (min-width: 1536px)</code></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

export const ContainerWidths = () => (
  <div className="space-y-8">
    <div>
      <h2 className="text-2xl font-bold text-slate-900 mb-2">Container Widths</h2>
      <p className="text-slate-600 mb-6">
        Maximum widths used for content containers.
      </p>
    </div>

    <div className="space-y-4">
      {containerWidths.map((width) => (
        <div key={width.name} className="space-y-1">
          <div className="flex items-center gap-2">
            <code className="text-sm font-medium text-slate-900">{width.name}</code>
            <span className="text-sm text-slate-500">({width.value})</span>
          </div>
          <div
            className="h-4 bg-brand-primary/20 border border-brand-primary/30 rounded"
            style={{ maxWidth: width.value, width: '100%' }}
          />
          <p className="text-xs text-slate-500">{width.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

export const CommonPatterns = () => (
  <div className="space-y-8">
    <div>
      <h2 className="text-2xl font-bold text-slate-900 mb-2">Common Spacing Patterns</h2>
      <p className="text-slate-600 mb-6">
        Recommended spacing values for common UI patterns.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="font-semibold text-slate-900 mb-4">Section Padding</h3>
        <ul className="space-y-2 text-sm text-slate-600">
          <li><code className="bg-slate-100 px-1 rounded">py-16</code> - Standard section (64px)</li>
          <li><code className="bg-slate-100 px-1 rounded">py-20</code> - Large section (80px)</li>
          <li><code className="bg-slate-100 px-1 rounded">py-24</code> - Hero section (96px)</li>
        </ul>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="font-semibold text-slate-900 mb-4">Card Padding</h3>
        <ul className="space-y-2 text-sm text-slate-600">
          <li><code className="bg-slate-100 px-1 rounded">p-4</code> - Compact card (16px)</li>
          <li><code className="bg-slate-100 px-1 rounded">p-6</code> - Standard card (24px)</li>
          <li><code className="bg-slate-100 px-1 rounded">p-8</code> - Large card (32px)</li>
        </ul>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="font-semibold text-slate-900 mb-4">Element Gaps</h3>
        <ul className="space-y-2 text-sm text-slate-600">
          <li><code className="bg-slate-100 px-1 rounded">gap-2</code> - Tight (8px)</li>
          <li><code className="bg-slate-100 px-1 rounded">gap-4</code> - Standard (16px)</li>
          <li><code className="bg-slate-100 px-1 rounded">gap-6</code> - Comfortable (24px)</li>
          <li><code className="bg-slate-100 px-1 rounded">gap-8</code> - Spacious (32px)</li>
        </ul>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="font-semibold text-slate-900 mb-4">Border Radius</h3>
        <ul className="space-y-2 text-sm text-slate-600">
          <li><code className="bg-slate-100 px-1 rounded">rounded-md</code> - Buttons, inputs</li>
          <li><code className="bg-slate-100 px-1 rounded">rounded-lg</code> - Small cards</li>
          <li><code className="bg-slate-100 px-1 rounded">rounded-xl</code> - Standard cards</li>
          <li><code className="bg-slate-100 px-1 rounded">rounded-2xl</code> - Large cards</li>
        </ul>
      </div>
    </div>
  </div>
);
