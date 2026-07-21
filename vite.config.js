import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
import { VitePWA } from 'vite-plugin-pwa';
/**
 * Vite configuration for YUVA BE Camera.
 *
 * Notes:
 * - PWA manifest/icons here are placeholders for the foundation stage.
 *   They are wired up properly (with the official logo) during the
 *   dedicated branding + PWA passes later in the build sequence.
 * - `vite-tsconfig-paths` keeps path aliases in a single source of truth
 *   (tsconfig.json) instead of duplicating them here.
 */
export default defineConfig({
    plugins: [
        react(),
        tsconfigPaths(),
        VitePWA({
            registerType: 'autoUpdate',
            injectRegister: 'auto',
            devOptions: {
                enabled: false,
            },
            workbox: {
                globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
                navigateFallback: '/offline.html',
                cleanupOutdatedCaches: true,
            },
            manifest: {
                name: 'YUVA BE Camera',
                short_name: 'YUVA Camera',
                description: 'A premium camera, editing and imaging platform by YUVA DESIGN GROUP.',
                start_url: '/',
                display: 'standalone',
                background_color: '#0B0B0C',
                theme_color: '#0B0B0C',
                icons: [
                    {
                        src: '/icons/icon-192.png',
                        sizes: '192x192',
                        type: 'image/png',
                    },
                    {
                        src: '/icons/icon-512.png',
                        sizes: '512x512',
                        type: 'image/png',
                    },
                    {
                        src: '/icons/icon-512-maskable.png',
                        sizes: '512x512',
                        type: 'image/png',
                        purpose: 'maskable',
                    },
                ],
            },
        }),
    ],
    resolve: {
        alias: {
            '@': '/src',
            '@components': '/src/components',
            '@features': '/src/features',
            '@pages': '/src/pages',
            '@layouts': '/src/layouts',
            '@hooks': '/src/hooks',
            '@context': '/src/context',
            '@store': '/src/store',
            '@services': '/src/services',
            '@lib': '/src/lib',
            '@utils': '/src/utils',
            '@styles': '/src/styles',
            '@icons': '/src/icons',
            '@assets': '/src/assets',
            '@types': '/src/types',
            '@locales': '/src/locales',
            '@camera': '/src/camera',
            '@editor': '/src/editor',
            '@gallery': '/src/gallery',
            '@filters': '/src/filters',
            '@ai': '/src/ai',
            '@router': '/src/router',
        },
    },
    server: {
        port: 5173,
        strictPort: false,
        open: false,
    },
    build: {
        target: 'es2022',
        sourcemap: true,
        rollupOptions: {
            output: {
                manualChunks: {
                    vendor: ['react', 'react-dom', 'react-router-dom'],
                    state: ['zustand', '@tanstack/react-query'],
                    motion: ['framer-motion'],
                },
            },
        },
    },
});
