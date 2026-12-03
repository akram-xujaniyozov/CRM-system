import eslint from '@eslint/js'
import importPlugin from 'eslint-plugin-import'
import prettierPlugin from 'eslint-plugin-prettier/recommended'
import reactHooksPlugin from 'eslint-plugin-react-hooks'
import reactRefreshPlugin from 'eslint-plugin-react-refresh'
import { config, configs } from 'typescript-eslint'

export default config(
  {
    ignores: ['dist', 'coverage', 'public', '**/*.d.ts'],
  },
  {
    // Faqat TS fayllar. .mjs/.js konfiglarni Prettier formatlaydi, ESLint emas
    files: ['**/*.{ts,tsx}'],
    extends: [
      eslint.configs.recommended,
      ...configs.strict,
      ...configs.stylistic,
      importPlugin.flatConfigs.recommended,
      importPlugin.flatConfigs.typescript,
      prettierPlugin, // doim oxirida
    ],
    plugins: {
      'react-hooks': reactHooksPlugin,
      'react-refresh': reactRefreshPlugin,
    },
    settings: {
      'import/internal-regex': '^@/',
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
          project: './tsconfig.json',
        },
      },
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/no-empty-function': [
        'error',
        { allow: ['arrowFunctions'] },
      ],

      // Modul topilmasa TypeScript o'zi xabar beradi; alias sozlamasida xato bo'lsa ham ESLint to'lib ketmaydi
      'import/no-unresolved': 'off',
      'import/order': [
        'error',
        {
          'groups': [
            ['builtin', 'external'],
            'internal',
            ['parent', 'sibling', 'index'],
          ],
          'newlines-between': 'always',
          'alphabetize': { order: 'asc', caseInsensitive: true },
        },
      ],

      'no-await-in-loop': 'error',
      'prefer-destructuring': ['error', { array: false, object: true }],
    },
  },
  {
    files: ['**/*.tsx'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          message:
            'React komponentlari uchun default export emas, named export ishlating.',
          selector: 'ExportDefaultDeclaration',
        },
      ],
    },
  },
)
