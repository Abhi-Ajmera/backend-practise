import globals from 'globals';
import pluginJs from '@eslint/js';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import unusedImports from 'eslint-plugin-unused-imports';

export default [
    {
        ignores: [
            'build/**',
            'node_modules/**',
            'lib/dto/custom-definitions/**',
            'src/static/**',
            'webStorm.config.js',
            'eslint.config.mjs',
            'src/utils/*.js',
        ],
    },
    {
        files: ['**/*.{js,mjs,cjs}'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {
                ...globals.node,
                ...globals.es2021,
            },
        },
        plugins: {
            'unused-imports': unusedImports,
        },
        rules: {
            'no-var': 'warn',
            'no-else-return': 'warn',
            'space-unary-ops': 'error',
            'new-cap': 'off',
            'no-shadow': 'off',
            camelcase: 'off',
            'func-names': 'off',
            'no-plusplus': 'off',
            'no-continue': 'off',
            'no-console': 'error',
            semi: ['error', 'always'],
            'global-require': 'off',
            'prefer-const': 'error',
            'no-multi-spaces': 'error',
            'no-await-in-loop': 'off',
            'no-unsafe-finally': 'off',
            'no-param-reassign': 'off',
            'space-in-parens': 'error',
            'consistent-return': 'off',
            quotes: ['error', 'single'],
            'no-underscore-dangle': 'off',
            'no-restricted-syntax': 'off',
            'class-methods-use-this': 'off',
            'quote-props': ['warn', 'as-needed'],
            'object-shorthand': ['warn', 'always'],
            'import/no-dynamic-require': 'off',
            'no-multiple-empty-lines': 'error',
            'import/prefer-default-export': 'off',
            'import/no-extraneous-dependencies': 'off',
            'no-unused-vars': 'off',
            'unused-imports/no-unused-imports': 'error',
            'unused-imports/no-unused-vars': [
                'warn',
                {
                    vars: 'all',
                    varsIgnorePattern: '^_',
                    args: 'after-used',
                    argsIgnorePattern: '^_',
                },
            ],
        },
    },
    pluginJs.configs.recommended,
    eslintPluginPrettierRecommended,
];
