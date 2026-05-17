import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          today: path.resolve(__dirname, 'today.html'),
          tomorrow: path.resolve(__dirname, 'tomorrow.html'),
          yesterday: path.resolve(__dirname, 'yesterday.html'),
          live: path.resolve(__dirname, 'live.html'),
          vip: path.resolve(__dirname, 'vip.html'),
          billing: path.resolve(__dirname, 'billing.html'),
          profile: path.resolve(__dirname, 'profile.html'),
          history: path.resolve(__dirname, 'history.html'),
          leaderboard: path.resolve(__dirname, 'leaderboard.html'),
          referrals: path.resolve(__dirname, 'referrals.html'),
          settings: path.resolve(__dirname, 'settings.html'),
          login: path.resolve(__dirname, 'login.html'),
          register: path.resolve(__dirname, 'register.html'),
          notifications: path.resolve(__dirname, 'notifications.html'),
          support: path.resolve(__dirname, 'support.html'),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
