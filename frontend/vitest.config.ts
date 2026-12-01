/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

/// <reference types="vitest" />
/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />

import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import paths from 'vite-tsconfig-paths'
import { defineConfig } from 'vitest/config'

export default defineConfig({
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
  test: {
    environment: 'jsdom',
    globals: true,
    css: true,
    setupFiles: './setupTests.ts',
    include: ['src/**/*.test.{ts,tsx}'],
    coverage: {
      enabled: false,
      provider: 'v8',
      reporter: ['html'],
      include: ['src/atoms/**', 'src/molecules/**', 'src/organisms/**'],
      exclude: ['src/**/index.ts'],
    },
    reporters: ['html'],
    root: './',
    deps: {
      optimizer: {
        web: {
          include: ['@react-input/mask'],
        },
      },
    },
  },
})
