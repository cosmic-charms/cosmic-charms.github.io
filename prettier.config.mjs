import baseConfig from '@cosmic-charms/infrastructure/prettier.config';

/** @type {import('prettier').Config} */
export default {
	...baseConfig,
	plugins: [...(baseConfig.plugins ?? []), 'prettier-plugin-astro'],
	overrides: [
		...(baseConfig.overrides ?? []),
		{
			files: '*.astro',
			options: {
				parser: 'astro',
			},
		},
	],
};
