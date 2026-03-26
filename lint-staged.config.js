export default {
  '*.{js,ts,jsx,tsx}': ['eslint --fix --config eslint.config.mjs', 'prettier --write'],
  '*.{json,md,yml,yaml}': ['prettier --write'],
};
