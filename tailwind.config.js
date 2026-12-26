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
  			ink: '#261D30',
          indigo: { 50:'#F6F2FA', 100:'#E7DDF0', 200:'#D5C9E3', 300:'#C9B5EB', 400:'#A48AD1', 500:'#8958C8', 600:'#7041A4', 700:'#603B86', 800:'#49315E', 900:'#302044' },
          blue: { 50:'#F6F2FA', 100:'#E7DDF0', 200:'#D5C9E3', 300:'#C9B5EB', 400:'#A48AD1', 500:'#8958C8', 600:'#7041A4', 700:'#603B86', 800:'#49315E', 900:'#302044' },
  			slate: '#302044',
  			mist: '#F6F2FA',
  			accent: '#7041A4',
  			subtle: '#6B6275',
  			rule: '#E0D7E9'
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
