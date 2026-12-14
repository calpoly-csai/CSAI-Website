module.exports = {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	corePlugins: {
		preflight: false
	},
	theme: {
		extend: {
			fontFamily: {
				inter: ['Inter', 'sans-serif']
			},
			keyframes: {
				zoomIn: {
					'0%, 100%': { transform: 'scale(1)' },
					'50%': { transform: 'scale(1.2)' }
				},
				zoomInMobile: {
					'0%, 100%': { transform: 'scale(1)' },
					'50%': { transform: 'scale(1.1)' }
				}
			},
			animation: {
				zoomIn: 'zoomIn 0.9s ease',
				zoomInMobile: 'zoomInMobile 0.9s ease'
			},
			colors: {
				primary: 'var(--color-primary)',
				'primary-variant': 'var(--color-primary-variant)',
				secondary: 'var(--color-secondary)',
				'secondary-variant': 'var(--color-secondary-variant)',
				'background-mid': 'var(--color-background-mid)',
				'background-light': 'var(--color-background-light)',
				'background-dark': 'var(--color-background-dark)',
				'text-light': 'var(--color-text-light)',
				'text-dark': 'var(--color-text-dark)'
			}
		}
	},
	plugins: []
};
