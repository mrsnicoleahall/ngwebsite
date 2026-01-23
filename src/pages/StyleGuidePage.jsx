
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Copy, Check, Palette, Type, MousePointer2, 
  Layout, Grid, Layers, Search, Moon, Sun,
  ArrowRight, Shield, Zap, Info, AlertTriangle, 
  CheckCircle2, Menu, Download
} from 'lucide-react';

const StyleGuidePage = () => {
  const { toast } = useToast();
  const [copiedCode, setCopiedCode] = useState(null);
  const [activeSection, setActiveSection] = useState('colors');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // --- Design System Data ---

  const colors = {
    brand: [
      { name: 'Primary Green', hex: '#3FBA8F', class: 'bg-[#3FBA8F]', textClass: 'text-[#3FBA8F]', usage: 'Primary brand identity, primary buttons, success states, key highlights.' },
      { name: 'Accent Orange', hex: '#F5A25D', class: 'bg-[#F5A25D]', textClass: 'text-[#F5A25D]', usage: 'Call-to-action buttons (CTAs), highlights, gradients, energy moments.' },
      { name: 'Secondary Blue', hex: '#1E3A5F', class: 'bg-[#1E3A5F]', textClass: 'text-[#1E3A5F]', usage: 'Deep backgrounds, professional trust indicators, footer backgrounds.' },
      { name: 'Dark Slate', hex: '#0F172A', class: 'bg-slate-900', textClass: 'text-slate-900', usage: 'Main headings, strong text, dark mode backgrounds.' },
      { name: 'Primary Gray', hex: '#6B7280', class: 'bg-[#6B7280]', textClass: 'text-[#6B7280]', usage: 'Subtle text, icons, secondary elements for a muted tone.' }, // Added new color
    ],
    neutral: [
      { name: 'White', hex: '#FFFFFF', class: 'bg-white', border: 'border-slate-200', usage: 'Card backgrounds, modal backgrounds, text on dark.' },
      { name: 'Slate 50', hex: '#F8FAFC', class: 'bg-slate-50', border: 'border-slate-200', usage: 'Page backgrounds, subtle section differentiation.' },
      { name: 'Slate 200', hex: '#E2E8F0', class: 'bg-slate-200', border: 'border-slate-300', usage: 'Borders, dividers, disabled states.' },
      { name: 'Slate 500', hex: '#64748B', class: 'bg-slate-500', textClass: 'text-slate-500', usage: 'Body text, supporting descriptions, metadata.' },
    ],
    status: [
      { name: 'Success', hex: '#22C55E', class: 'bg-green-500', textClass: 'text-green-500', usage: 'Success toasts, completion indicators, positive trends.' },
      { name: 'Error', hex: '#EF4444', class: 'bg-red-500', textClass: 'text-red-500', usage: 'Error messages, destructive actions, alerts.' },
      { name: 'Warning', hex: '#F59E0B', class: 'bg-amber-500', textClass: 'text-amber-500', usage: 'Attention needed, pending states.' },
      { name: 'Info', hex: '#3B82F6', class: 'bg-blue-500', textClass: 'text-blue-500', usage: 'Informational alerts, links.' },
    ]
  };

  const gradients = [
    { name: 'Brand Horizontal', class: 'bg-gradient-to-r from-[#3FBA8F] to-[#F5A25D]', usage: 'Text clips, primary button hovers, progress bars.' },
    { name: 'Hero Overlay', class: 'bg-gradient-to-br from-slate-900 via-slate-800 to-[#3FBA8F]/20', usage: 'Hero section backgrounds behind images.' },
    { name: 'Subtle Glow', class: 'bg-gradient-to-br from-[#3FBA8F]/10 via-transparent to-[#F5A25D]/10', usage: 'Card backgrounds, decorative blobs.' },
    { name: 'Dark Depth', class: 'bg-gradient-to-b from-slate-900 to-slate-800', usage: 'Footer backgrounds, dark section backgrounds.' },
  ];

  const typography = [
    { element: 'H1', size: 'text-5xl md:text-7xl', weight: 'font-extrabold', leading: 'leading-tight', usage: 'Main page titles, hero headings.' },
    { element: 'H2', size: 'text-4xl md:text-5xl', weight: 'font-bold', leading: 'leading-tight', usage: 'Section headings, major feature groups.' },
    { element: 'H3', size: 'text-2xl md:text-3xl', weight: 'font-bold', leading: 'leading-snug', usage: 'Card titles, feature titles.' },
    { element: 'H4', size: 'text-xl', weight: 'font-bold', leading: 'leading-snug', usage: 'Subsection titles, smaller card headers.' },
    { element: 'Body Large', size: 'text-lg md:text-xl', weight: 'font-normal', leading: 'leading-relaxed', usage: 'Lead paragraphs, intro text.' },
    { element: 'Body', size: 'text-base', weight: 'font-normal', leading: 'leading-relaxed', usage: 'Standard content, descriptions.' },
    { element: 'Small', size: 'text-sm', weight: 'font-medium', leading: 'leading-normal', usage: 'Metadata, captions, labels.' },
  ];

  const buttons = [
    { name: 'Primary CTA', variant: 'default', class: 'bg-[#F5A25D] hover:bg-[#d98a48] text-white shadow-lg', usage: 'Main conversion actions (Book Demo, Sign Up).' },
    { name: 'Secondary', variant: 'secondary', class: 'bg-[#3FBA8F] hover:bg-[#3FBA8F]/90 text-white shadow-md', usage: 'Alternative primary actions, "Learn More".' },
    { name: 'Outline', variant: 'outline', class: 'border-slate-200 hover:bg-slate-50 text-slate-900', usage: 'Secondary options, cancel actions, filters.' },
    { name: 'Ghost', variant: 'ghost', class: 'hover:bg-slate-100 text-slate-600', usage: 'Navigation items, icon buttons.' },
  ];

  const spacing = [
    { name: 'px-4 (1rem)', value: '16px' },
    { name: 'px-6 (1.5rem)', value: '24px' },
    { name: 'px-8 (2rem)', value: '32px' },
    { name: 'py-12 (3rem)', value: '48px' },
    { name: 'py-24 (6rem)', value: '96px' },
    { name: 'gap-4 (1rem)', value: '16px' },
    { name: 'gap-8 (2rem)', value: '32px' },
  ];

  const rounding = [
    { name: 'rounded-lg', class: 'rounded-lg', value: '0.5rem (8px)', usage: 'Small cards, inputs, internal elements.' },
    { name: 'rounded-xl', class: 'rounded-xl', value: '0.75rem (12px)', usage: 'Standard cards, buttons, dropdowns.' },
    { name: 'rounded-2xl', class: 'rounded-2xl', value: '1rem (16px)', usage: 'Large cards, modal dialogs.' },
    { name: 'rounded-3xl', class: 'rounded-3xl', value: '1.5rem (24px)', usage: 'Feature containers, images.' },
    { name: 'rounded-full', class: 'rounded-full', value: '9999px', usage: 'Pills, avatars, icon containers, CTA buttons.' },
  ];

  const shadows = [
    { name: 'Shadow SM', class: 'shadow-sm', usage: 'Subtle borders, inputs.' },
    { name: 'Shadow MD', class: 'shadow-md', usage: 'Dropdowns, secondary cards.' },
    { name: 'Shadow LG', class: 'shadow-lg', usage: 'Primary cards, sticky headers.' },
    { name: 'Shadow XL', class: 'shadow-xl', usage: 'Modals, floating elements.' },
    { name: 'Shadow 2XL', class: 'shadow-2xl', usage: 'Major feature highlights.' },
    { name: 'Glow Primary', class: 'shadow-lg shadow-[#3FBA8F]/20', usage: 'Primary elements glow.' },
    { name: 'Glow Accent', class: 'shadow-lg shadow-[#F5A25D]/20', usage: 'CTA button glow.' },
  ];

  // --- Helper Functions ---

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    toast({
      title: "Copied to clipboard",
      description: <code className="bg-slate-100 px-2 py-1 rounded text-xs">{text}</code>,
    });
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredData = (data, key = 'name') => {
    if (!searchQuery) return data;
    return data.filter(item => 
      item[key].toLowerCase().includes(searchQuery.toLowerCase()) || 
      (item.usage && item.usage.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  };

  return (
    <>
      <Helmet>
        <title>Design System & Style Guide | NexGen Virtual Workplace</title>
        <meta name="description" content="Comprehensive documentation of the NexGen Virtual Workplace design system, including colors, typography, components, and usage guidelines." />
      </Helmet>

      <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-slate-900 text-slate-50' : 'bg-white text-slate-900'}`}>
        
        {/* Navigation Sidebar / Header */}
        <header className={`sticky top-0 z-50 border-b ${isDarkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-200'} backdrop-blur-md`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Palette className="w-6 h-6 text-[#3FBA8F]" />
              <h1 className="font-bold text-lg hidden sm:block">NexGen Design System</h1>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input 
                  placeholder="Search styles..." 
                  className="pl-9 h-9 w-64 bg-transparent"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => setIsDarkMode(!isDarkMode)}
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </Button>
            </div>
          </div>
          
          {/* Mobile Search */}
          <div className="md:hidden px-4 pb-4">
            <Input 
              placeholder="Search styles..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          {/* Sub-nav */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 overflow-x-auto no-scrollbar">
            <div className="flex gap-2">
              {['colors', 'typography', 'buttons', 'gradients', 'spacing', 'components'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                    activeSection === section 
                      ? 'bg-[#3FBA8F] text-white' 
                      : isDarkMode 
                        ? 'text-slate-400 hover:text-white hover:bg-slate-800' 
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24">
          
          {/* 1. Colors Section */}
          <section id="colors" className="scroll-mt-32">
            <div className="mb-8 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2 mb-2">
                <Palette className="w-6 h-6 text-[#3FBA8F]" />
                <h2 className="text-3xl font-bold">Colors</h2>
              </div>
              <p className={`text-lg ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Our color palette is designed to be fresh, modern, and accessible.
              </p>
            </div>

            <div className="space-y-12">
              {/* Brand Colors */}
              <div>
                <h3 className="text-xl font-semibold mb-6">Brand Colors</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filteredData(colors.brand).map((color, idx) => (
                    <div key={idx} className={`rounded-xl overflow-hidden border ${isDarkMode ? 'border-slate-800 bg-slate-800' : 'border-slate-200 bg-white'} shadow-sm group`}>
                      <div className={`h-32 ${color.class} relative flex items-center justify-center`}>
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors cursor-pointer" onClick={() => handleCopy(color.hex, `color-${idx}`)} />
                        {copiedCode === `color-${idx}` && <Check className="text-white w-8 h-8 drop-shadow-md" />}
                      </div>
                      <div className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-bold">{color.name}</span>
                          <code 
                            className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded cursor-pointer hover:bg-slate-200"
                            onClick={() => handleCopy(color.hex, `hex-${idx}`)}
                          >
                            {color.hex}
                          </code>
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-3 leading-snug">{color.usage}</p>
                        <div 
                          className="text-xs text-slate-400 font-mono cursor-pointer hover:text-[#3FBA8F]"
                          onClick={() => handleCopy(color.class, `class-${idx}`)}
                        >
                          {color.class}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status & Neutral */}
              <div className="grid lg:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-xl font-semibold mb-6">Status Colors</h3>
                  <div className="space-y-4">
                    {filteredData(colors.status).map((color, idx) => (
                      <div key={idx} className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-lg ${color.class} shadow-sm cursor-pointer hover:scale-105 transition-transform`} onClick={() => handleCopy(color.hex, `status-${idx}`)} />
                        <div>
                          <p className="font-medium">{color.name}</p>
                          <p className="text-sm text-slate-500">{color.hex}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-6">Neutral Palette</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {filteredData(colors.neutral).map((color, idx) => (
                      <div key={idx} className={`p-4 rounded-lg border ${isDarkMode ? 'border-slate-700' : 'border-slate-200'} flex items-center justify-between group`}>
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full border border-slate-300 ${color.class}`} />
                          <span className="font-medium text-sm">{color.name}</span>
                        </div>
                        <Copy 
                          className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 cursor-pointer"
                          onClick={() => handleCopy(color.hex, `neutral-${idx}`)} 
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Typography Section */}
          <section id="typography" className="scroll-mt-32">
            <div className="mb-8 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2 mb-2">
                <Type className="w-6 h-6 text-[#3FBA8F]" />
                <h2 className="text-3xl font-bold">Typography</h2>
              </div>
              <p className={`text-lg ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                We use Inter for all UI text. Headings are bold and tight; body copy is relaxed for readability.
              </p>
            </div>

            <div className={`rounded-2xl p-8 border ${isDarkMode ? 'border-slate-800 bg-slate-800/50' : 'border-slate-200 bg-slate-50'}`}>
              <div className="space-y-8">
                {filteredData(typography, 'element').map((type, idx) => (
                  <div key={idx} className="grid md:grid-cols-12 gap-6 items-baseline border-b border-slate-200/10 pb-8 last:border-0 last:pb-0">
                    <div className="md:col-span-3">
                      <span className="text-sm font-mono text-[#3FBA8F] mb-1 block">{type.element}</span>
                      <div className="flex flex-col gap-1 text-xs text-slate-500 font-mono">
                        <code className="cursor-pointer hover:text-[#3FBA8F]" onClick={() => handleCopy(type.size, `size-${idx}`)}>{type.size}</code>
                        <code className="cursor-pointer hover:text-[#3FBA8F]" onClick={() => handleCopy(type.weight, `weight-${idx}`)}>{type.weight}</code>
                        <code className="cursor-pointer hover:text-[#3FBA8F]" onClick={() => handleCopy(type.leading, `leading-${idx}`)}>{type.leading}</code>
                      </div>
                    </div>
                    <div className="md:col-span-9">
                      <p className={`${type.size} ${type.weight} ${type.leading} mb-2`}>
                        The quick brown fox jumps over the lazy dog
                      </p>
                      <p className="text-sm text-slate-500 italic">Usage: {type.usage}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 3. Buttons Section */}
          <section id="buttons" className="scroll-mt-32">
            <div className="mb-8 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2 mb-2">
                <MousePointer2 className="w-6 h-6 text-[#3FBA8F]" />
                <h2 className="text-3xl font-bold">Buttons</h2>
              </div>
              <p className={`text-lg ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Our primary CTA uses the accent orange (#F5A25D). Secondary actions use brand green or outline styles.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {filteredData(buttons).map((btn, idx) => (
                <div key={idx} className={`p-6 rounded-xl border ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="font-bold">{btn.name}</h3>
                    <code className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-slate-500">{btn.variant}</code>
                  </div>
                  
                  <div className="flex flex-wrap gap-4 mb-6">
                    <Button variant={btn.variant} className={btn.class}>
                      Default State
                    </Button>
                    <Button variant={btn.variant} className={btn.class} disabled>
                      Disabled
                    </Button>
                    <Button variant={btn.variant} className={btn.class} size="sm">
                      Small
                    </Button>
                  </div>

                  <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg relative group">
                    <code className="text-xs text-slate-600 dark:text-slate-300 font-mono break-all">{btn.class}</code>
                    <Copy 
                      className="absolute top-2 right-2 w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 cursor-pointer"
                      onClick={() => handleCopy(btn.class, `btn-code-${idx}`)}
                    />
                  </div>
                  <p className="mt-4 text-sm text-slate-500">{btn.usage}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Gradients Section */}
          <section id="gradients" className="scroll-mt-32">
            <div className="mb-8 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2 mb-2">
                <Layers className="w-6 h-6 text-[#3FBA8F]" />
                <h2 className="text-3xl font-bold">Gradients & Shadows</h2>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {filteredData(gradients).map((grad, idx) => (
                <div key={idx} className="group">
                  <div className={`h-32 w-full rounded-xl ${grad.class} mb-4 shadow-sm relative`}>
                     <div className="absolute bottom-2 right-2 bg-black/20 backdrop-blur-sm text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                       Preview
                     </div>
                  </div>
                  <h3 className="font-bold mb-1">{grad.name}</h3>
                  <div 
                    className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700 cursor-pointer hover:border-[#3FBA8F]"
                    onClick={() => handleCopy(grad.class, `grad-${idx}`)}
                  >
                    <code className="text-xs font-mono truncate mr-2">{grad.class}</code>
                    <Copy className="w-3 h-3 text-slate-400" />
                  </div>
                </div>
              ))}
            </div>

            <h3 className="text-xl font-semibold mb-6">Shadow Depth Scale</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {shadows.map((shadow, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div 
                    className={`w-16 h-16 bg-white dark:bg-slate-800 rounded-xl mb-3 ${shadow.class} flex items-center justify-center`}
                  >
                    <span className="text-xs font-mono opacity-50">{idx + 1}</span>
                  </div>
                  <span className="text-xs text-center font-medium">{shadow.name}</span>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Spacing & Rounding */}
          <section id="spacing" className="scroll-mt-32">
            <div className="mb-8 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2 mb-2">
                <Layout className="w-6 h-6 text-[#3FBA8F]" />
                <h2 className="text-3xl font-bold">Spacing & Rounding</h2>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h3 className="text-xl font-semibold mb-6">Border Radius</h3>
                <div className="space-y-6">
                  {filteredData(rounding).map((rad, idx) => (
                    <div key={idx} className="flex items-center gap-6">
                      <div className={`w-24 h-24 border-2 border-[#3FBA8F] bg-[#3FBA8F]/10 flex items-center justify-center text-[#3FBA8F] font-mono text-xs ${rad.class}`}>
                        {rad.value}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold">{rad.name}</span>
                          <code className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-slate-500">{rad.class}</code>
                        </div>
                        <p className="text-sm text-slate-500">{rad.usage}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-6">Spacing Scale</h3>
                <div className="space-y-4">
                  {filteredData(spacing).map((space, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-mono text-slate-500">{space.name}</span>
                        <span className="text-slate-400">{space.value}</span>
                      </div>
                      <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: space.value }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: idx * 0.1 }}
                          className="h-full bg-[#3FBA8F]/50"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 6. Visual Examples (Components) */}
          <section id="components" className="scroll-mt-32">
             <div className="mb-8 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2 mb-2">
                <Grid className="w-6 h-6 text-[#3FBA8F]" />
                <h2 className="text-3xl font-bold">Visual Components</h2>
              </div>
              <p className={`text-lg ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Putting it all together in cohesive UI elements.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              
              {/* Feature Card Example */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Feature Card</h3>
                <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200 hover:border-[#3FBA8F]/50 transition-colors group cursor-pointer relative overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-br from-[#3FBA8F]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                   <div className="relative z-10">
                     <div className="w-12 h-12 bg-[#3FBA8F]/10 rounded-xl flex items-center justify-center mb-6 text-[#3FBA8F] group-hover:bg-[#3FBA8F] group-hover:text-white transition-colors">
                       <Zap className="w-6 h-6" />
                     </div>
                     <h4 className="text-xl font-bold text-slate-900 mb-3">Instant Deployment</h4>
                     <p className="text-slate-600 mb-6">Launch your virtual workplace in minutes, not months. Pre-configured templates make it easy.</p>
                     <div className="flex items-center text-[#F5A25D] font-bold text-sm">
                       Learn more <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                     </div>
                   </div>
                </div>
              </div>

              {/* Solutions Page Hero (Standard Pattern) */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Solutions Page Hero</h3>
                <p className="text-xs text-slate-400 mb-2">Standard pattern for SMB, BPO, CCaaS, Enterprise, and Webex pages. Uses dark gradient overlay with white text.</p>
                <div className="relative rounded-3xl overflow-hidden text-white min-h-[350px] flex items-center justify-center">
                   {/* Background with dark gradient overlay */}
                   <div className="absolute inset-0">
                     <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c" alt="Team" className="w-full h-full object-cover" />
                     <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/60" />
                   </div>

                   <div className="relative z-10 text-center px-6 py-10">
                     <span className="px-4 py-1.5 rounded-full bg-[#3FBA8F]/20 text-[#3FBA8F] border border-[#3FBA8F]/30 text-xs font-bold uppercase tracking-widest mb-4 inline-block">
                       Solutions Badge
                     </span>
                     <h2 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
                       Main Headline <br />
                       <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3FBA8F] to-[#F5A25D]">Gradient Text</span>
                     </h2>
                     <p className="text-slate-300 mb-6 text-sm leading-relaxed max-w-md mx-auto">
                       Supporting description with text-slate-300 for readability on dark backgrounds.
                     </p>
                     <Button className="bg-[#F5A25D] hover:bg-[#d98a48] text-white border-none shadow-lg shadow-[#F5A25D]/20 rounded-full px-8">
                       Book A Tour!
                       <ArrowRight className="ml-2 w-4 h-4" />
                     </Button>
                   </div>
                </div>
                <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg text-xs font-mono text-slate-600 dark:text-slate-300">
                  <p className="mb-1"><strong>Section:</strong> text-white min-h-screen</p>
                  <p className="mb-1"><strong>Overlay:</strong> bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/60</p>
                  <p><strong>Description:</strong> text-slate-300</p>
                </div>
              </div>

              {/* Generic Hero Header */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Generic Hero Header</h3>
                <div className="relative rounded-3xl overflow-hidden bg-slate-900 text-white p-10 flex flex-col items-start justify-center min-h-[300px]">
                   <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-[#3FBA8F]/20" />
                   <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20" />

                   <div className="relative z-10 max-w-md">
                     <span className="px-3 py-1 rounded-full bg-[#3FBA8F]/20 text-[#3FBA8F] border border-[#3FBA8F]/30 text-xs font-bold mb-4 inline-block">
                       NEW FEATURE
                     </span>
                     <h2 className="text-3xl font-bold mb-4 leading-tight">
                       Collaborate <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3FBA8F] to-[#F5A25D]">Without Limits</span>
                     </h2>
                     <p className="text-slate-300 mb-6 text-sm leading-relaxed">
                       Experience the future of work with our immersive virtual platform.
                     </p>
                     <div className="flex gap-3">
                       <Button className="bg-[#F5A25D] hover:bg-[#d98a48] text-white border-none shadow-lg shadow-[#F5A25D]/20">
                         Get Started
                       </Button>
                       <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 hover:text-white bg-transparent">
                         Tour
                       </Button>
                     </div>
                   </div>
                </div>
              </div>

              {/* Form Section Example */}
              <div className="space-y-4">
                 <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Interactive Form</h3>
                 <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
                    <div className="space-y-4 max-w-sm mx-auto">
                      <div className="text-center mb-6">
                        <h4 className="font-bold text-slate-900">Join the Newsletter</h4>
                        <p className="text-sm text-slate-500">Weekly updates on remote work.</p>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-700 uppercase">Email Address</label>
                        <Input placeholder="name@company.com" className="bg-white text-slate-900" />
                      </div>
                      <Button className="w-full bg-[#3FBA8F] hover:bg-[#2d8a6b] text-white">
                        Subscribe
                      </Button>
                      <p className="text-xs text-center text-slate-400 mt-4 flex items-center justify-center gap-1">
                        <Shield className="w-3 h-3" /> No spam, secure data.
                      </p>
                    </div>
                 </div>
              </div>

              {/* Alert/Notification Example */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Notifications</h3>
                <div className="space-y-3">
                   <div className="flex gap-4 p-4 rounded-xl bg-green-50 border border-green-200 text-green-900">
                     <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                     <div>
                       <h5 className="font-bold text-sm">Success!</h5>
                       <p className="text-sm text-green-800">Your settings have been saved successfully.</p>
                     </div>
                   </div>
                   
                   <div className="flex gap-4 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900">
                     <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                     <div>
                       <h5 className="font-bold text-sm">Attention Needed</h5>
                       <p className="text-sm text-amber-800">Your subscription is expiring in 3 days.</p>
                     </div>
                   </div>

                   <div className="flex gap-4 p-4 rounded-xl bg-blue-50 border border-blue-200 text-blue-900">
                     <Info className="w-5 h-5 text-blue-600 flex-shrink-0" />
                     <div>
                       <h5 className="font-bold text-sm">New Update</h5>
                       <p className="text-sm text-blue-800">Check out the latest features in the dashboard.</p>
                     </div>
                   </div>
                </div>
              </div>

            </div>
          </section>

          {/* Usage Guidelines */}
          <section className="bg-slate-900 text-slate-300 rounded-3xl p-8 md:p-12 relative overflow-hidden">
            {/* Decorative element removed for performance */}
            
            <div className="relative z-10 max-w-3xl">
              <h2 className="text-3xl font-bold text-white mb-6">Usage Guidelines</h2>
              <div className="space-y-6 text-lg leading-relaxed">
                <p>
                  <strong className="text-[#3FBA8F]">Consistency is key.</strong> Always use the defined spacing scale (multiples of 4px) rather than arbitrary values.
                </p>
                <p>
                  <strong className="text-[#F5A25D]">Primary Actions.</strong> Use the Accent Orange (#F5A25D) sparsely—only for the main "conversion" action on a page (e.g., "Book Demo"). Secondary actions should use Outline or Ghost styles.
                </p>
                <p>
                  <strong className="text-white">Typography Hierarchy.</strong> Don't skip heading levels. Use H1 for page titles, H2 for major sections, and H3 for card titles. Ensure high contrast for accessibility.
                </p>
                {/* Removed the "Download Assets" button */}
              </div>
            </div>
          </section>

        </main>
      </div>
    </>
  );
};

export default StyleGuidePage;
