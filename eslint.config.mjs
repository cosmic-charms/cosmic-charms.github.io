import baseConfig from '@cosmic-charms/infrastructure/eslint.config';
import plugins from '@cosmic-charms/infrastructure/eslint.plugins';
import eslintPluginAstro from 'eslint-plugin-astro';

import { defineConfig } from 'eslint/config';

const withoutReactRules = baseConfig.map((entry) => {
	if (!entry.rules) {
		return entry;
	}

	const rules = Object.fromEntries(
		Object.entries(entry.rules).filter(([name]) => !name.startsWith('react/') && !name.startsWith('react-hooks/')),
	);

	return {
		...entry,
		rules,
	};
});

export default defineConfig([
	{
		plugins: {
			js: plugins.js,
			import: plugins.import,
			perfectionist: plugins.perfectionist,
			unicorn: plugins.unicorn,
		},
	},
	...withoutReactRules,
	...eslintPluginAstro.configs.recommended,
	{
		rules: {
			'unicorn/prevent-abbreviations': [
				'error',
				{
					allowList: {
						Props: true,
					},
				},
			],
		},
	},
	{
		ignores: ['dist/**', '.astro/**', 'skills-lock.json', '.well-known/**'],
	},
]);
