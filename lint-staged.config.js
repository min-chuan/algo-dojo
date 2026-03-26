module.exports = {
  '*.{js,ts,jsx,tsx}': [
    'eslint --fix --config eslint.config.js',
    'prettier --write',
  ],
  '*.{json,md,yml,yaml}': [
    'prettier --write',
  ],
};
