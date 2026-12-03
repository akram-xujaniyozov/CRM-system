import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'
import { defineConfig } from 'vite'
import svgr from 'vite-plugin-svgr'
import paths from 'vite-tsconfig-paths'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const BASE_PATH = process.env.BASE_PATH || '/'

export default defineConfig(() => {
  return {
    base: BASE_PATH,
    build: {
      outDir: 'dist',
      sourcemap: false, // productionda false bo'lsin
      target: 'es2020', // yoki 'es2017' - brauzer supportga qarab o'zgartiring
      assetsInlineLimit: 4096, // 4kb dan kichik fayllar inline bo'ladi
      rollupOptions: {
        output: {
          chunkFileNames: 'assets/js/[name]-[hash].js',
          entryFileNames: 'assets/js/[name]-[hash].js',
          assetFileNames: ({ name }) => {
            if (/\.(css)$/.test(name ?? '')) {
              return 'assets/css/[name]-[hash][extname]'
            }

            if (/\.(png|jpe?g|svg|gif|webp|avif)$/.test(name ?? '')) {
              return 'assets/images/[name]-[hash][extname]'
            }

            return 'assets/[name]-[hash][extname]'
          },
        },
      },
      // clean old builds handled by vite by default when outDir is inside project
    },
    server: {
      open: true,
      port: 3000,
      strictPort: false,
      // agar kerak bo'lsa backend uchun proxy qo'shing:
      proxy: {
        '/api': {
          target: 'http://localhost:8000',
          changeOrigin: true,
        },
      },
    },
    plugins: [
      react(),
      paths(),
      svgr({
        include: '**/*.svg?react',
        svgrOptions: {
          plugins: ['@svgr/plugin-svgo', '@svgr/plugin-jsx'],
          svgoConfig: {
            floatPrecision: 2,
          },
        },
      }),
    ],
    publicDir: path.resolve(__dirname, './public'),
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    // optimizeDeps: {
    //   include: ['@react-input/mask'],
    // },
    // kerak bo'lsa define bilan global constantlarni o'tkazish mumkin:
    define: {
      __APP_VERSION__: JSON.stringify(
        process.env.npm_package_version || '0.0.0',
      ),
    },
    // buildni yuklash vaqtida loglarni hohlamasangiz limitni oshirmang
  }
})
