// vite.config.js — 144Hz Performance-Optimized Build
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Vite's dev server does not run Vercel's /api functions, so the assistant
 * endpoint is mounted here as middleware using the same handler that ships to
 * production. The key is read from .env.local (gitignored) and only ever
 * exists in the node process — it is never injected into the client bundle.
 */
function assistantDevApi(env) {
  return {
    name: "assistant-dev-api",
    apply: "serve",
    configureServer(server) {
      if (env.OPENAI_API_KEY) process.env.OPENAI_API_KEY = env.OPENAI_API_KEY;
      for (const route of ["assistant", "transcribe", "speak"]) {
        server.middlewares.use(`/api/${route}`, async (req, res) => {
          try {
            const mod = await server.ssrLoadModule(`/api/${route}.js`);
            await mod.default(req, res);
          } catch (err) {
            server.config.logger.error(`[${route}] ${err?.message || err}`);
            if (!res.headersSent) res.statusCode = 500;
            res.end(JSON.stringify({ error: "Assistant failed to start." }));
          }
        });
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
  plugins: [react(), assistantDevApi(env)],
  assetsInclude: ['**/*.pdf'],

  build: {
    // Enable CSS code splitting — each lazy-loaded page gets its own CSS chunk
    cssCodeSplit: true,

    // Target modern browsers for smaller, faster bundles
    target: 'es2020',

    // Optimal chunk splitting for lazy-loaded pages
    rollupOptions: {
      output: {
        manualChunks: {
          // Core React — cached across all pages
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          // Animation libraries — only loaded when needed
          'vendor-motion': ['framer-motion'],
          // Icons — frequently used, cache separately
          'vendor-icons': ['lucide-react'],
          // 3D Engine — isolated chunk loaded only on Innovation Journey
          'vendor-three': ['three', '@react-three/fiber'],
        },
      },
    },

    // Increase chunk size warning threshold (we have large pages)
    chunkSizeWarningLimit: 800,
  },

  // Dev server optimizations for 144Hz development
  server: {
    // Pre-bundle heavy deps so they don't cause jank during HMR
    warmup: {
      clientFiles: [
        './src/pages/Overview.jsx',
        './src/components/Navbar.jsx',
      ],
    },
  },

  // Optimize dep pre-bundling
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'framer-motion'
    ],
  },
  };
});
