// .eslintrc.cjs
module.exports = {
    extends: [
        'eslint:recommended',
        'plugin:react/recommended', // React plugin rules
        'plugin:react-hooks/recommended', // Rules for useEffect, useState, etc.
        'plugin:prettier/recommended', // Integrates Prettier as an ESLint rule
    ],
    parserOptions: {
        ecmaVersion: 2020,
        sourceType: 'module',
        ecmaFeatures: {
            jsx: true,
        },
    },
    plugins: ['react', 'react-hooks', 'prettier'],
    rules: {
        'prettier/prettier': 'error', // Makes Prettier formatting errors fail the linter
        'react/react-in-jsx-scope': 'off', // Recommended for modern React versions (17+)
    },
};
