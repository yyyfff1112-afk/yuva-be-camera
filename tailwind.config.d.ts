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
declare const _default: {
    darkMode: ["class", string];
    content: string[];
    theme: {
        extend: {
            colors: {
                ink: {
                    50: string;
                    100: string;
                    200: string;
                    300: string;
                    400: string;
                    500: string;
                    600: string;
                    700: string;
                    800: string;
                    900: string;
                    950: string;
                };
                paper: {
                    50: string;
                    100: string;
                    200: string;
                    300: string;
                    400: string;
                };
                gold: {
                    100: string;
                    200: string;
                    300: string;
                    400: string;
                    500: string;
                    600: string;
                    700: string;
                    800: string;
                };
                danger: {
                    400: string;
                    500: string;
                    600: string;
                };
                success: {
                    400: string;
                    500: string;
                };
                warning: {
                    400: string;
                    500: string;
                };
            };
            fontFamily: {
                display: [string, string, string];
                sans: [string, string, string, string];
                mono: [string, string, string, string];
            };
            fontSize: {
                xs: [string, {
                    lineHeight: string;
                }];
                sm: [string, {
                    lineHeight: string;
                }];
                base: [string, {
                    lineHeight: string;
                }];
                lg: [string, {
                    lineHeight: string;
                }];
                xl: [string, {
                    lineHeight: string;
                }];
                '2xl': [string, {
                    lineHeight: string;
                }];
                '3xl': [string, {
                    lineHeight: string;
                }];
                '4xl': [string, {
                    lineHeight: string;
                }];
                '5xl': [string, {
                    lineHeight: string;
                }];
            };
            spacing: {
                4.5: string;
                13: string;
                18: string;
                22: string;
            };
            borderRadius: {
                xs: string;
                sm: string;
                DEFAULT: string;
                md: string;
                lg: string;
                xl: string;
                '2xl': string;
                panel: string;
            };
            boxShadow: {
                'glass-light': string;
                'glass-dark': string;
                'gold-glow': string;
            };
            backdropBlur: {
                glass: string;
            };
            transitionTimingFunction: {
                premium: string;
            };
            keyframes: {
                'fade-in': {
                    '0%': {
                        opacity: string;
                    };
                    '100%': {
                        opacity: string;
                    };
                };
                'scale-in': {
                    '0%': {
                        opacity: string;
                        transform: string;
                    };
                    '100%': {
                        opacity: string;
                        transform: string;
                    };
                };
            };
            animation: {
                'fade-in': string;
                'scale-in': string;
            };
        };
    };
    plugins: never[];
};
export default _default;
