/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import type { ColorShades } from './types'

export const colorTokens: Record<string, ColorShades> = {
  neutral: {
    10: '#FFFFFF',
    20: '#FCFCFD',
    30: '#F4F5F7',
    40: '#E2E4E9',
  },
  dark: {
    10: '#B4B8C2',
    20: '#7D8290',
    30: '#4A4E5A',
    40: '#23262E',
  },
  accent: {
    10: '#E6E9FC',
    20: '#C2CBFA',
    30: '#7C8CEE',
    40: '#5A67D8',
    50: '#4C51BF',
  },
  green: {
    10: '#E6F4EA',
    20: '#C2E3C9',
    30: '#7CC47F',
    40: '#4CAF50',
    50: '#3B8D40',
  },
  yellow: {
    10: '#FFF8E1',
    20: '#FFEDAA',
    30: '#FFE37B',
    40: '#FFD740',
    50: '#FFC400',
  },
  red: {
    10: '#FFEBEE',
    20: '#FFCDD2',
    30: '#EF9A9A',
    40: '#F44336',
    50: '#D32F2F',
  },
  info: {
    10: '#E1F5FE',
    20: '#B3E5FC',
    30: '#81D4FA',
    40: '#4FC3F7',
    50: '#29B6F6',
  },
}
