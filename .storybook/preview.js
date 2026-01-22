import '../src/index.css';

/** @type { import('@storybook/react').Preview } */
const preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },
    backgrounds: {
      default: 'dark',
      values: [
        {
          name: 'dark',
          value: '#0F172A'
        },
        {
          name: 'light',
          value: '#ffffff'
        },
        {
          name: 'brand',
          value: '#1E3A5F'
        }
      ]
    },
    // Brand colors for reference
    brandColors: {
      primary: '#3FBA8F',
      accent: '#F5A25D',
      secondary: '#1E3A5F',
      darkSlate: '#0F172A'
    }
  },
  globalTypes: {
    theme: {
      description: 'Global theme for components',
      defaultValue: 'dark',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: ['light', 'dark'],
        dynamicTitle: true
      }
    }
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme || 'dark';
      return (
        <div className={`${theme === 'dark' ? 'dark bg-slate-900' : 'bg-white'} min-h-screen p-4`}>
          <Story />
        </div>
      );
    }
  ]
};

export default preview;
