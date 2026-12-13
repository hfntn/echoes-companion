import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({ base: './', plugins: [react(), VitePWA({ registerType: 'autoUpdate', includeAssets: ['icon.svg', 'apple-touch-icon.png'], manifest: { name: 'Echoes Companion', short_name: 'Echoes', lang: 'fr', theme_color: '#173b31', background_color: '#f4efdf', display: 'standalone', start_url: './', icons: [{ src: 'pwa-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' }, { src: 'pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }] }, workbox: { navigateFallback: 'index.html' } })] });
