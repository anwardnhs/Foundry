import tailwindcssAnimate from "tailwindcss-animate"

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
  	extend: {
  		colors: {
  			ink: '#26313D',
          indigo: { 50:'#EFF4F8', 100:'#DFE9F1', 200:'#C6D5E2', 300:'#AEC5D9', 400:'#8DAAC3', 500:'#527FA3', 600:'#355F83', 700:'#315574', 800:'#344B60', 900:'#273442' },
          blue: { 50:'#EFF4F8', 100:'#DFE9F1', 200:'#C6D5E2', 300:'#AEC5D9', 400:'#8DAAC3', 500:'#527FA3', 600:'#355F83', 700:'#315574', 800:'#344B60', 900:'#273442' },
  			slate: '#273442',
  			mist: '#EFF4F8',
  			accent: '#355F83',
  			subtle: '#586674',
  			rule: '#D5E0E9'
  		},
  		fontFamily: {
  			sans: [
  				'Inter',
  				'sans-serif'
  			],
  			mono: [
  				'JetBrains Mono',
  				'monospace'
  			]
  		},
  		fontSize: {
  			'display-xl': [
  				'96px',
  				{
  					lineHeight: '1.05',
  					letterSpacing: '-0.03em'
  				}
  			],
  			'display-lg': [
  				'72px',
  				{
  					lineHeight: '1.05',
  					letterSpacing: '-0.03em'
  				}
  			],
  			'display-md': [
  				'56px',
  				{
  					lineHeight: '1.08',
  					letterSpacing: '-0.02em'
  				}
  			],
  			'display-sm': [
  				'40px',
  				{
  					lineHeight: '1.1',
  					letterSpacing: '-0.02em'
  				}
  			],
  			'body-xl': [
  				'20px',
  				{
  					lineHeight: '1.6'
  				}
  			],
  			'body-lg': [
  				'16px',
  				{
  					lineHeight: '1.6'
  				}
  			],
  			'body-md': [
  				'14px',
  				{
  					lineHeight: '1.6'
  				}
  			],
  			'body-sm': [
  				'12px',
  				{
  					lineHeight: '1.5'
  				}
  			]
  		},
  		maxWidth: {
  			site: '1440px'
  		},
  		spacing: {
  			'site-x': '80px',
  			'site-x-mobile': '24px'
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
  		}
  	}
  },
  plugins: [tailwindcssAnimate],
}
