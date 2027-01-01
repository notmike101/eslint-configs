import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const repoRoot = path.resolve(__dirname, '..', '..');

export const fixtureCases = [
  {
    id: 'js',
    fixtureDir: path.join(repoRoot, 'fixtures', 'js'),
    configFile: 'eslint.config.js',
    packageDir: path.join(repoRoot, 'packages', 'eslint-config-js'),
    packageName: '@notmike101/eslint-config-js',
    peerPackages: [
      '@eslint/js',
      '@stylistic/eslint-plugin',
      'eslint-plugin-import-x',
      'eslint-plugin-regexp',
      'eslint-plugin-sort-class-members',
      'eslint-plugin-unicorn',
      'globals',
    ],
    validFiles: [
      'src/app.js',
      'src/imports-valid.js',
      'scripts/build.config.mjs',
    ],
    invalidFiles: [
      {
        file: 'src/imports-invalid.js',
        expectedRuleIds: ['import/no-unresolved', 'import/named'],
      },
      {
        file: 'src/regex-invalid.js',
        expectedRuleIds: ['regexp/prefer-d', 'regexp/prefer-plus-quantifier'],
      },
      {
        file: 'src/list-style-invalid.js',
        expectedRuleIds: ['@stylistic/list-style'],
      },
      {
        file: 'src/class-members-invalid.js',
        expectedRuleIds: ['sort-class-members/sort-class-members'],
      },
      {
        file: 'src/no-var.js',
        expectedRuleIds: ['no-var'],
      },
      {
        file: 'src/try-padding.js',
        expectedRuleIds: [
          '@stylistic/padding-line-between-statements',
          '@stylistic/padded-blocks',
        ],
      },
    ],
  },
  {
    id: 'ts',
    fixtureDir: path.join(repoRoot, 'fixtures', 'ts'),
    configFile: 'eslint.config.js',
    packageDir: path.join(repoRoot, 'packages', 'eslint-config-ts'),
    packageName: '@notmike101/eslint-config-ts',
    peerPackages: [
      '@eslint/js',
      '@stylistic/eslint-plugin',
      'eslint-plugin-import-x',
      'eslint-plugin-regexp',
      'eslint-plugin-sort-class-members',
      'eslint-plugin-unicorn',
      'globals',
      'typescript-eslint',
      'typescript',
    ],
    validFiles: [
      'src/app.ts',
      'src/imports-valid.ts',
      'scripts/build.config.mts',
    ],
    invalidFiles: [
      {
        file: 'src/regex-invalid.ts',
        expectedRuleIds: ['regexp/prefer-d', 'regexp/prefer-plus-quantifier'],
      },
      {
        file: 'src/explicit-any.ts',
        expectedRuleIds: ['@typescript-eslint/no-explicit-any'],
      },
    ],
  },
  {
    id: 'jsdoc',
    fixtureDir: path.join(repoRoot, 'fixtures', 'jsdoc'),
    configFile: 'eslint.config.js',
    packageDir: path.join(repoRoot, 'packages', 'eslint-config-jsdoc'),
    packageName: '@notmike101/eslint-config-jsdoc',
    peerPackages: [
      'eslint-plugin-jsdoc',
    ],
    validFiles: [
      'src/valid.js',
      'src/object-shapes.js',
    ],
    invalidFiles: [
      {
        file: 'src/missing-jsdoc.js',
        expectedRuleIds: ['jsdoc/require-jsdoc'],
      },
      {
        file: 'src/generic-object.js',
        expectedRuleIds: ['jsdoc/no-restricted-syntax'],
      },
    ],
  },
];
