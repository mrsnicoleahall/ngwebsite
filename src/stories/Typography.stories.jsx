/**
 * NexGen Typography System
 * Font styles and text hierarchy used throughout the application
 */
export default {
  title: 'Design System/Typography',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Typography system for NexGen Virtual Workplace. Uses Inter font family with carefully designed type scales.'
      }
    }
  }
};

const TypographyExample = ({ tag: Tag, className, children, description }) => (
  <div className="mb-8 pb-8 border-b border-slate-700 last:border-0">
    <div className="flex items-start gap-4 mb-2">
      <code className="text-emerald-400 text-sm bg-slate-800 px-2 py-1 rounded">&lt;{Tag}&gt;</code>
      <span className="text-slate-500 text-sm">{className}</span>
    </div>
    <Tag className={className}>{children}</Tag>
    {description && <p className="text-slate-500 text-sm mt-2">{description}</p>}
  </div>
);

export const Headings = {
  render: () => (
    <div className="p-6 max-w-4xl">
      <TypographyExample
        tag="h1"
        className="text-5xl md:text-7xl font-extrabold text-white tracking-tight"
        description="Hero headlines, main page titles. Use sparingly - one per page."
      >
        Transform Your Workplace
      </TypographyExample>

      <TypographyExample
        tag="h2"
        className="text-4xl md:text-5xl font-bold text-white"
        description="Section headers, major content divisions."
      >
        Why Choose NexGen?
      </TypographyExample>

      <TypographyExample
        tag="h3"
        className="text-2xl md:text-3xl font-bold text-white"
        description="Sub-section headers, card titles."
      >
        Enterprise-Grade Security
      </TypographyExample>

      <TypographyExample
        tag="h4"
        className="text-xl font-bold text-white"
        description="Minor headers, list titles."
      >
        Key Features
      </TypographyExample>
    </div>
  )
};

export const BodyText = {
  render: () => (
    <div className="p-6 max-w-4xl">
      <TypographyExample
        tag="p"
        className="text-lg md:text-xl text-slate-300 leading-relaxed"
        description="Lead paragraphs, introductory text, hero descriptions."
      >
        NexGen Virtual Workplace transforms how remote teams collaborate, communicate, and succeed together. Our platform brings the best of in-office culture to distributed teams worldwide.
      </TypographyExample>

      <TypographyExample
        tag="p"
        className="text-base text-slate-400 leading-relaxed"
        description="Standard body text, descriptions, content paragraphs."
      >
        Whether you're a small startup or a large enterprise, our virtual workplace solutions scale with your needs. Experience seamless collaboration with video conferencing, real-time messaging, and intelligent workspace management.
      </TypographyExample>

      <TypographyExample
        tag="p"
        className="text-sm text-slate-500"
        description="Supporting text, captions, metadata."
      >
        Last updated: January 2026 · 5 min read · By NexGen Team
      </TypographyExample>
    </div>
  )
};

export const Links = {
  render: () => (
    <div className="p-6 max-w-4xl space-y-6">
      <div>
        <h3 className="text-white font-semibold mb-2">Primary Link</h3>
        <a href="#" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4">
          Learn more about our solutions →
        </a>
      </div>

      <div>
        <h3 className="text-white font-semibold mb-2">Secondary Link</h3>
        <a href="#" className="text-slate-400 hover:text-white transition-colors">
          View documentation
        </a>
      </div>

      <div>
        <h3 className="text-white font-semibold mb-2">Navigation Link</h3>
        <a href="#" className="text-slate-300 hover:text-emerald-400 font-medium">
          Solutions
        </a>
      </div>
    </div>
  )
};

export const Lists = {
  render: () => (
    <div className="p-6 max-w-4xl space-y-8">
      <div>
        <h3 className="text-white font-semibold mb-4">Feature List</h3>
        <ul className="space-y-2">
          {['Real-time collaboration', 'HD video conferencing', 'Secure file sharing', 'Team analytics'].map((item) => (
            <li key={item} className="flex items-center gap-2 text-slate-300">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-white font-semibold mb-4">Numbered List</h3>
        <ol className="space-y-2 list-decimal list-inside text-slate-300">
          <li>Sign up for a free trial</li>
          <li>Invite your team members</li>
          <li>Set up your virtual workspace</li>
          <li>Start collaborating!</li>
        </ol>
      </div>
    </div>
  )
};
