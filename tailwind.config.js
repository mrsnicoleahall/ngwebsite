/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{js,jsx}',
		'./components/**/*.{js,jsx}',
		'./app/**/*.{js,jsx}',
		'./src/**/*.{js,jsx}',
	],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px',
			},
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
        
        // Custom Brand Palette
        brand: {
          primary: '#3FBA8F', // Green (Dominant)
          accent: '#F76E23', // Orange (Highlights/CTAs)
          secondary: '#1E3A5F', // Deep Blue
          gray: '#6B7280', // Neutral Gray (text, borders)
          tertiary: '#8B5CF6', // Purple
          warm: '#D4A574', // Warm Tan
          dark: '#0F172A', // Dark Slate
          light: '#F8FAFC', // Off-white
          muted: '#64748B', // Slate Gray
        },

				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))',
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))',
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))',
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))',
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))',
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))',
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))',
				},
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)',
			},
			keyframes: {
				'accordion-down': {
					from: { height: 0 },
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: 0 },
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
			},
			typography: {
				DEFAULT: {
					css: {
						maxWidth: 'none',
						color: '#334155',
						a: {
							color: '#3FBA8F',
							textDecoration: 'none',
							fontWeight: '500',
							'&:hover': {
								textDecoration: 'underline',
							},
						},
						strong: {
							color: '#0f172a',
							fontWeight: '600',
						},
						h2: {
							color: '#0f172a',
							fontWeight: '700',
							marginTop: '2.5rem',
							marginBottom: '1rem',
							paddingBottom: '0.75rem',
							borderBottom: '1px solid #e2e8f0',
						},
						h3: {
							color: '#0f172a',
							fontWeight: '600',
							marginTop: '2rem',
							marginBottom: '0.75rem',
						},
						h4: {
							color: '#0f172a',
							fontWeight: '600',
							marginTop: '1.5rem',
							marginBottom: '0.5rem',
						},
						p: {
							marginTop: '1.25rem',
							marginBottom: '1.25rem',
							lineHeight: '1.75',
						},
						blockquote: {
							fontStyle: 'normal',
							fontWeight: '400',
							color: '#334155',
							borderLeftWidth: '4px',
							borderLeftColor: '#3FBA8F',
							backgroundColor: '#f8fafc',
							paddingTop: '1rem',
							paddingRight: '1.5rem',
							paddingBottom: '1rem',
							paddingLeft: '1.5rem',
							marginTop: '2rem',
							marginBottom: '2rem',
							borderRadius: '0 0.5rem 0.5rem 0',
							quotes: 'none',
						},
						'blockquote p': {
							marginTop: '0.5rem',
							marginBottom: '0.5rem',
						},
						'blockquote p:first-of-type::before': {
							content: 'none',
						},
						'blockquote p:last-of-type::after': {
							content: 'none',
						},
						ul: {
							marginTop: '1.5rem',
							marginBottom: '1.5rem',
							paddingLeft: '1.5rem',
						},
						ol: {
							marginTop: '1.5rem',
							marginBottom: '1.5rem',
							paddingLeft: '1.5rem',
						},
						li: {
							marginTop: '0.5rem',
							marginBottom: '0.5rem',
						},
						hr: {
							marginTop: '3rem',
							marginBottom: '3rem',
							borderColor: '#e2e8f0',
						},
						img: {
							borderRadius: '0.75rem',
							marginTop: '2rem',
							marginBottom: '2rem',
						},
						code: {
							color: '#0f172a',
							backgroundColor: '#f1f5f9',
							paddingLeft: '0.375rem',
							paddingRight: '0.375rem',
							paddingTop: '0.125rem',
							paddingBottom: '0.125rem',
							borderRadius: '0.25rem',
							fontSize: '0.875em',
							fontWeight: '500',
						},
						'code::before': {
							content: 'none',
						},
						'code::after': {
							content: 'none',
						},
						pre: {
							backgroundColor: '#0f172a',
							color: '#e2e8f0',
							borderRadius: '0.75rem',
							padding: '1.5rem',
							marginTop: '2rem',
							marginBottom: '2rem',
							overflowX: 'auto',
						},
						'pre code': {
							backgroundColor: 'transparent',
							padding: '0',
							fontSize: '0.875rem',
							fontWeight: '400',
						},
					},
				},
			},
		},
	},
	plugins: [
		require('tailwindcss-animate'),
		require('@tailwindcss/typography'),
	],
};