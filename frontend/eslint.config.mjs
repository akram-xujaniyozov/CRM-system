/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import eslint from '@eslint/js'
import importPlugin from 'eslint-plugin-import'
import licentPlugin from 'eslint-plugin-license-header'
import prettierPlugin from 'eslint-plugin-prettier/recommended'
import reactHooksPlugin from 'eslint-plugin-react-hooks'
import reactRefreshPlugin from 'eslint-plugin-react-refresh'
import { configs, config } from 'typescript-eslint'

export default config(
  {
    ignores: ['dist', 'lib', 'html'],
  },
  {
    extends: [
      importPlugin.flatConfigs.recommended,
      importPlugin.flatConfigs.typescript,
      eslint.configs.recommended,
      ...configs.strict,
      ...configs.stylistic,
      prettierPlugin,
      {
        plugins: {
          'react-hooks': reactHooksPlugin,
          'react-refresh': reactRefreshPlugin,
          'license-header': licentPlugin,
        },
        rules: {
          'react-hooks/exhaustive-deps': 'error',
          'react-hooks/rules-of-hooks': 'error',
          'license-header/header': [
            'error',
            [
              '/* Copyright © Matbaa Paper:',
              '   This deliverable is considered Developed Content. */',
            ],
          ],
        },
      },
    ],
    settings: {
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
          project: './tsconfig.json',
        },
      },
    },
    rules: {
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/consistent-type-imports': 'error',
      'no-await-in-loop': 'error',
      'no-restricted-imports': [
        'error',
        {
          paths: [],
          patterns: [
            {
              group: ['src/organisms/*'],
              message:
                'Organisms should not import components from lower layers directly. Use abstraction where needed.',
            },
          ],
        },
      ],
      'no-unused-expressions': 'error',
      'prefer-destructuring': [
        'error',
        {
          array: false,
          object: true,
        },
      ],
      'import/order': [
        'error',
        {
          'groups': [
            ['builtin', 'external'],
            ['internal', 'parent', 'sibling', 'index'],
          ],
          'newlines-between': 'never',
          'alphabetize': {
            order: 'asc',
            caseInsensitive: true,
          },
        },
      ],
    },
  },
  {
    files: ['**/*.tsx'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          message:
            'Use named exports instead of default exports for React components.',
          selector: 'ExportDefaultDeclaration',
        },
      ],
    },
  }
)
