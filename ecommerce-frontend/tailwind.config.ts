import type { Config } from "tailwindcss";

const config: Config = {
	darkMode: ["class"],
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
    	extend: {
			fontFamily: {
				'jura': ['var(--font-jura)', 'Jura', 'sans-serif'],
				'sans': ['var(--font-jura)', 'Jura', 'system-ui', 'sans-serif'],
				hwtArtz: ["HWTArtz", "Poppins", "sans-serif"],
			},
    		backgroundImage: {
    			'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
    			'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))'
    		},
    		colors: {
    			// Modern Electronics Theme Colors
    			'primary-color': '#0F172A', // Slate-900 - Deep tech dark
    			'secondary-color': '#06B6D4', // Cyan-500 - Tech blue
    			'accent-color': '#8B5CF6', // Violet-500 - Modern purple
    			'success-color': '#10B981', // Emerald-500 - Green success
    			'warning-color': '#F59E0B', // Amber-500 - Warning
    			'danger-color': '#EF4444', // Red-500 - Danger
    			'text-color': '#1F2937', // Gray-800 - Main text
    			'text-light': '#6B7280', // Gray-500 - Light text
    			'white-color': '#FFFFFF',
    			'black-color': '#000000',
    			'frame-bg-color': '#F8FAFC', // Slate-50 - Light background
    			'tech-bg': '#F1F5F9', // Slate-100 - Tech background
    			'primary-hover-color': '#1E293B', // Slate-800 - Primary hover
    			'secondary-hover-color': '#0891B2', // Cyan-600 - Secondary hover
    			'custom-gray-color': '#E2E8F0', // Slate-200 - Custom gray
    			'border-color': '#CBD5E1', // Slate-300 - Borders
    			'green-color': '#10B981', // Emerald-500 - Success green
    			
    			// Shadcn UI variables
    			background: 'hsl(var(--background))',
    			foreground: 'hsl(var(--foreground))',
    			card: {
    				DEFAULT: 'hsl(var(--card))',
    				foreground: 'hsl(var(--card-foreground))'
    			},
    			popover: {
    				DEFAULT: 'hsl(var(--popover))',
    				foreground: 'hsl(var(--popover-foreground))'
    			},
    			primary: {
    				DEFAULT: 'hsl(var(--primary))',
    				foreground: 'hsl(var(--primary-foreground))'
    			},
    			secondary: {
    				DEFAULT: 'hsl(var(--secondary))',
    				foreground: 'hsl(var(--secondary-foreground))'
    			},
    			muted: {
    				DEFAULT: 'hsl(var(--muted))',
    				foreground: 'hsl(var(--muted-foreground))'
    			},
    			accent: {
    				DEFAULT: 'hsl(var(--accent))',
    				foreground: 'hsl(var(--accent-foreground))'
    			},
    			destructive: {
    				DEFAULT: 'hsl(var(--destructive))',
    				foreground: 'hsl(var(--destructive-foreground))'
    			},
    			border: 'hsl(var(--border))',
    			input: 'hsl(var(--input))',
    			ring: 'hsl(var(--ring))',
    			chart: {
    				'1': 'hsl(var(--chart-1))',
    				'2': 'hsl(var(--chart-2))',
    				'3': 'hsl(var(--chart-3))',
    				'4': 'hsl(var(--chart-4))',
    				'5': 'hsl(var(--chart-5))'
    			},
    			sidebar: {
    				DEFAULT: 'hsl(var(--sidebar-background))',
    				foreground: 'hsl(var(--sidebar-foreground))',
    				primary: 'hsl(var(--sidebar-primary))',
    				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
    				accent: 'hsl(var(--sidebar-accent))',
    				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
    				border: 'hsl(var(--sidebar-border))',
    				ring: 'hsl(var(--sidebar-ring))'
    			}
    		},
    		fontSize: {
    			'header-one': ["2.5rem", { lineHeight: "3rem", fontWeight: "500" }],
    			'header-two': ["1.875rem", { lineHeight: "2.225rem", fontWeight: "500" }],
    			'header-three': ["1.5rem", { lineHeight: "1.75rem", fontWeight: "500" }],
    			'header-four': ["1.25rem", { lineHeight: "1.5rem", fontWeight: "500" }],
    			'menu-text': ["1rem", { lineHeight: "1.25rem", fontWeight: "500" }],
    			'paragraph-text': ["0.875rem", { lineHeight: "1rem", fontWeight: "400" }],
    			'bold-text': ["1rem", { lineHeight: "1.5rem", fontWeight: "700" }],
    			'validation-text': ["0.75rem", { lineHeight: "1rem", fontWeight: "600" }],
    			'button-text': ["0.875rem", { lineHeight: "1rem", fontWeight: "500", letterSpacing: "0.05em" }],
    			'label-text': ["0.75rem", { lineHeight: "1rem" }]
    		},
    		borderRadius: {
    			lg: 'var(--radius)',
    			md: 'calc(var(--radius) - 2px)',
    			sm: 'calc(var(--radius) - 4px)'
    		},
    		keyframes: {
    			'accordion-down': {
    				from: {
    					height: '0'
    				},
    				to: {
    					height: 'var(--radix-accordion-content-height)'
    				}
    			},
    			'accordion-up': {
    				from: {
    					height: 'var(--radix-accordion-content-height)'
    				},
    				to: {
    					height: '0'
    				}
    			}
    		},
    		animation: {
    			'accordion-down': 'accordion-down 0.2s ease-out',
    			'accordion-up': 'accordion-up 0.2s ease-out'
    		},
    		screens: {
    			'xs': '380px',   // Extra small phones
    			'sm': '640px',   // Small devices (landscape phones)
    			'md': '768px',   // Medium devices (tablets)
    			'lg': '1024px',  // Large devices (desktops)
    			'xl': '1280px',  // Extra large devices
    			'2xl': '1536px', // 2X Large devices
    			// Custom breakpoints for better responsive control
    			'mobile': {'max': '767px'}, // Mobile only
    			'tablet': {'min': '768px', 'max': '1023px'}, // Tablet only
    			'desktop': {'min': '1024px'}, // Desktop and up
    			'mobile-sm': {'max': '479px'}, // Small mobile
    			'mobile-lg': {'min': '480px', 'max': '767px'}, // Large mobile
    		}
    	}
    },
	plugins: [require("tailwindcss-animate")],
};
export default config;
