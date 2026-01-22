import React from 'react';

export default {
  title: 'Brand/Assets',
  parameters: {
    layout: 'padded',
  },
};

const brandAssets = {
  logos: [
    {
      name: 'NexGen Long Logo',
      description: 'Horizontal logo for headers and wide spaces',
      files: [
        { format: 'SVG', path: '/brand/NexGenLongLogo.svg', size: 'Vector' },
        { format: 'PNG', path: '/brand/NexGenLongLogo.png', size: '1x' },
        { format: 'PNG @2x', path: '/brand/NexGenLongLogo@2x.png', size: '2x' },
      ],
      preview: '/brand/NexGenLongLogo.svg',
    },
    {
      name: 'NexGen Tall Logo',
      description: 'Vertical/stacked logo for compact spaces',
      files: [
        { format: 'SVG', path: '/brand/NexGenTallLogo.svg', size: 'Vector' },
        { format: 'PNG', path: '/brand/NexGenTallLogo.png', size: '1x' },
        { format: 'PNG @2x', path: '/brand/NexGenTallLogo@2x.png', size: '2x' },
      ],
      preview: '/brand/NexGenTallLogo.svg',
    },
    {
      name: 'NexGen Virtual Workspace Long',
      description: 'Full brand name horizontal logo',
      files: [
        { format: 'PNG', path: '/brand/NexGenVirtualWorkspaceLong.png', size: '1x' },
      ],
      preview: '/brand/NexGenVirtualWorkspaceLong.png',
    },
    {
      name: 'NexGen Virtual Workspace Tall',
      description: 'Full brand name stacked logo',
      files: [
        { format: 'PNG', path: '/brand/NexGenVirtualWorkspaceTall.png', size: '1x' },
      ],
      preview: '/brand/NexGenVirtualWorkspaceTall.png',
    },
  ],
  icons: [
    {
      name: 'Triangle Icon',
      description: 'Brand triangle mark for favicons and app icons',
      files: [
        { format: 'SVG', path: '/brand/triangle.svg', size: 'Vector' },
        { format: 'PNG', path: '/brand/triangle.png', size: '1x' },
        { format: 'PNG @2x', path: '/brand/triangle@2x.png', size: '2x' },
      ],
      preview: '/brand/triangle.svg',
    },
    {
      name: 'Tiny Triangle',
      description: 'Small triangle for tight spaces and bullets',
      files: [
        { format: 'SVG', path: '/brand/tinytriangle.svg', size: 'Vector' },
        { format: 'PNG', path: '/brand/tinytriangle.png', size: '1x' },
        { format: 'PNG @2x', path: '/brand/tinytriangle@2x.png', size: '2x' },
      ],
      preview: '/brand/tinytriangle.svg',
    },
  ],
};

const DownloadButton = ({ href, label }) => (
  <a
    href={href}
    download
    className="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-md bg-slate-100 text-slate-700 hover:bg-brand-primary hover:text-white transition-colors"
  >
    {label}
  </a>
);

const AssetCard = ({ asset, darkBg = false }) => (
  <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
    <div className={`p-8 flex items-center justify-center min-h-[160px] ${darkBg ? 'bg-slate-900' : 'bg-slate-50'}`}>
      <img
        src={asset.preview}
        alt={asset.name}
        className="max-h-24 max-w-full object-contain"
      />
    </div>
    <div className="p-4 border-t border-slate-200">
      <h3 className="font-semibold text-slate-900 mb-1">{asset.name}</h3>
      <p className="text-sm text-slate-500 mb-3">{asset.description}</p>
      <div className="flex flex-wrap gap-2">
        {asset.files.map((file, idx) => (
          <DownloadButton key={idx} href={file.path} label={`${file.format}`} />
        ))}
      </div>
    </div>
  </div>
);

export const Logos = () => (
  <div className="space-y-8">
    <div>
      <h2 className="text-2xl font-bold text-slate-900 mb-2">Logo Assets</h2>
      <p className="text-slate-600 mb-6">
        Download official NexGen logos in various formats. SVG is recommended for web use, PNG @2x for high-DPI displays.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      {brandAssets.logos.map((asset, idx) => (
        <AssetCard key={idx} asset={asset} />
      ))}
    </div>

    <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
      <h4 className="font-medium text-amber-800 mb-1">Usage Guidelines</h4>
      <ul className="text-sm text-amber-700 list-disc list-inside space-y-1">
        <li>Maintain minimum clear space around the logo</li>
        <li>Do not stretch, distort, or rotate the logo</li>
        <li>Use SVG format whenever possible for best quality</li>
        <li>On dark backgrounds, ensure sufficient contrast</li>
      </ul>
    </div>
  </div>
);

export const Icons = () => (
  <div className="space-y-8">
    <div>
      <h2 className="text-2xl font-bold text-slate-900 mb-2">Icon Assets</h2>
      <p className="text-slate-600 mb-6">
        Triangle brand marks for favicons, app icons, and decorative elements.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      {brandAssets.icons.map((asset, idx) => (
        <AssetCard key={idx} asset={asset} />
      ))}
    </div>

    <h3 className="text-lg font-semibold text-slate-900 mt-8 mb-4">Preview on Backgrounds</h3>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="p-6 bg-white border border-slate-200 rounded-lg flex items-center justify-center">
        <img src="/brand/triangle.svg" alt="Triangle on white" className="h-12" />
      </div>
      <div className="p-6 bg-slate-100 rounded-lg flex items-center justify-center">
        <img src="/brand/triangle.svg" alt="Triangle on light gray" className="h-12" />
      </div>
      <div className="p-6 bg-slate-900 rounded-lg flex items-center justify-center">
        <img src="/brand/triangle.svg" alt="Triangle on dark" className="h-12" />
      </div>
      <div className="p-6 bg-brand-primary rounded-lg flex items-center justify-center">
        <img src="/brand/triangle.svg" alt="Triangle on brand" className="h-12" />
      </div>
    </div>
  </div>
);

export const AllAssets = () => (
  <div className="space-y-12">
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Brand Assets</h1>
      <p className="text-slate-600">
        Official NexGen Virtual Workplace brand assets. Click any format button to download.
      </p>
    </div>

    <section>
      <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">Logos</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {brandAssets.logos.map((asset, idx) => (
          <AssetCard key={idx} asset={asset} />
        ))}
      </div>
    </section>

    <section>
      <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">Icons & Marks</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {brandAssets.icons.map((asset, idx) => (
          <AssetCard key={idx} asset={asset} />
        ))}
      </div>
    </section>

    <section className="p-6 bg-slate-50 rounded-xl border border-slate-200">
      <h2 className="text-lg font-bold text-slate-900 mb-3">Brand Colors</h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div>
          <div className="h-16 rounded-lg mb-2" style={{ backgroundColor: '#3FBA8F' }} />
          <p className="text-sm font-medium text-slate-900">Primary Green</p>
          <p className="text-xs text-slate-500">#3FBA8F</p>
        </div>
        <div>
          <div className="h-16 rounded-lg mb-2" style={{ backgroundColor: '#F76E23' }} />
          <p className="text-sm font-medium text-slate-900">Accent Orange</p>
          <p className="text-xs text-slate-500">#F76E23</p>
        </div>
        <div>
          <div className="h-16 rounded-lg mb-2" style={{ backgroundColor: '#1E3A5F' }} />
          <p className="text-sm font-medium text-slate-900">Secondary Blue</p>
          <p className="text-xs text-slate-500">#1E3A5F</p>
        </div>
        <div>
          <div className="h-16 rounded-lg mb-2 border border-slate-200" style={{ backgroundColor: '#6B7280' }} />
          <p className="text-sm font-medium text-slate-900">Neutral Gray</p>
          <p className="text-xs text-slate-500">#6B7280</p>
        </div>
        <div>
          <div className="h-16 rounded-lg mb-2" style={{ backgroundColor: '#0F172A' }} />
          <p className="text-sm font-medium text-slate-900">Dark Slate</p>
          <p className="text-xs text-slate-500">#0F172A</p>
        </div>
      </div>
    </section>
  </div>
);
