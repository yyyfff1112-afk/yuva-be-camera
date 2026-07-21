/**
 * ============================================================
 * YUVA BE Camera — Design Token System
 * ============================================================
 *
 * Palette (named, derived from the brand mark's warm gold):
 *   ink   — near-black neutrals, the dark-mode surface family
 *   paper — warm-neutral light family (deliberately not a cream/
 *           terracotta pairing — kept closer to true neutral so the
 *           gold accent stays the only warm note)
 *   gold  — the signature accent, pulled from the logo's gradient
 *
 * Type roles:
 *   display — Fraunces, a soft-contrast serif used sparingly for
 *             headings; carries the "premium creative software" tone
 *   sans    — Manrope, the everyday UI/body face
 *   mono    — JetBrains Mono, reserved for camera/EXIF data readouts
 *             (ISO, shutter speed, resolution) — a functional accent
 *             tied directly to the subject rather than decoration
 *
 * Radius is intentionally restrained: mostly tight (instrument-like),
 * with a couple of larger values reserved for glass panels/modals.
 */
export default {
    darkMode: ['class', '[data-theme="dark"]'],
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            colors: {
                ink: {
                    50: '#F1F1EF',
                    100: '#E3E3E0',
                    200: '#B9B9B6',
                    300: '#8F8F8C',
                    400: '#5E5E5D',
                    500: '#3A3A3D',
                    600: '#29292E',
                    700: '#1C1C20',
                    800: '#131316',
                    900: '#0E0E10',
                    950: '#0B0B0C',
                },
                paper: {
                    50: '#FCFCFB',
                    100: '#F5F5F3',
                    200: '#E8E7E3',
                    300: '#D6D4CE',
                    400: '#B9B7AF',
                },
                gold: {
                    100: '#F6E3B4',
                    200: '#EFD08A',
                    300: '#E8C777',
                    400: '#D9A94E',
                    500: '#C4922F',
                    600: '#A97418',
                    700: '#8A5D14',
                    800: '#6B4710',
                },
                danger: {
                    400: '#E5786B',
                    500: '#D14F40',
                    600: '#B33A2D',
                },
                success: {
                    400: '#7CBF95',
                    500: '#4F9E6E',
                },
                warning: {
                    400: '#E0B860',
                    500: '#C99B36',
                },
            },
            fontFamily: {
                display: ['"Fraunces"', 'Georgia', 'serif'],
                sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
            },
            fontSize: {
                xs: ['0.75rem', { lineHeight: '1.4' }],
                sm: ['0.875rem', { lineHeight: '1.5' }],
                base: ['1rem', { lineHeight: '1.6' }],
                lg: ['1.125rem', { lineHeight: '1.6' }],
                xl: ['1.375rem', { lineHeight: '1.5' }],
                '2xl': ['1.75rem', { lineHeight: '1.35' }],
                '3xl': ['2.25rem', { lineHeight: '1.25' }],
                '4xl': ['3rem', { lineHeight: '1.15' }],
                '5xl': ['3.75rem', { lineHeight: '1.08' }],
            },
            spacing: {
                4.5: '1.125rem',
                13: '3.25rem',
                18: '4.5rem',
                22: '5.5rem',
            },
            borderRadius: {
                xs: '2px',
                sm: '4px',
                DEFAULT: '6px',
                md: '8px',
                lg: '12px',
                xl: '16px',
                '2xl': '24px',
                panel: '20px',
            },
            boxShadow: {
                'glass-light': '0 1px 1px rgba(11,11,12,0.04), 0 8px 24px -8px rgba(11,11,12,0.12)',
                'glass-dark': '0 1px 1px rgba(0,0,0,0.3), 0 12px 32px -8px rgba(0,0,0,0.55)',
                'gold-glow': '0 0 0 1px rgba(217,169,78,0.35), 0 8px 24px -6px rgba(201,155,54,0.35)',
            },
            backdropBlur: {
                glass: '20px',
            },
            transitionTimingFunction: {
                premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
            },
            keyframes: {
                'fade-in': {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                'scale-in': {
                    '0%': { opacity: '0', transform: 'scale(0.96)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
            },
            animation: {
                'fade-in': 'fade-in 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                'scale-in': 'scale-in 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
            },
        },
    },
    plugins: [],
};
