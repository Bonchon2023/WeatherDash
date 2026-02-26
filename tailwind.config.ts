import type { Config } from 'tailwindcss'

export default {
    content: [
        './app/components/**/*.{vue,js,ts}',
        './app/layouts/**/*.vue',
        './app/pages/**/*.vue',
        './app/plugins/**/*.{js,ts}',
        './app/app.vue',
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                'primary': '#2b8cee',
                'background-light': '#f6f7f8',
                'background-dark': '#101922',
                'card-dark': '#1a2632',
                'accent-blue': '#3b82f6',
                // Nighttime theme additions (for reuse later)
                'accent-purple': '#8b5cf6',
                'night-blue': '#1e1b4b',
            },
            fontFamily: {
                'display': ['Space Grotesk', 'sans-serif']
            },
            borderRadius: {
                DEFAULT: '0.25rem',
                lg: '0.5rem',
                xl: '0.75rem',
                full: '9999px'
            }
        }
    }
} satisfies Config
