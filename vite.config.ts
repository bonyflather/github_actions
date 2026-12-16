
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    base: '/github_actions/',
    plugins: [react()],
    server: {
        port: 8080,
        open: true,
    },
    build: {
        outDir: 'dist',
    },
    css: {
        modules: {
            generateScopedName: '[name]__[local]__[hash:base64:5]',
        },
    },
});

