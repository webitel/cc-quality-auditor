// temporary: verifies the coverage report from reusable-workflows@v2 (do not merge)
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	resolve: {
		dedupe: [
			'vue',
			'@vue/compat',
			'zod',
			'pinia',
		],
		alias: {
			'@': resolve(__dirname, 'src'),
			lodash: 'lodash-es',
		},
	},
	plugins: [
		vue({
			template: {
				compilerOptions: {
					compatConfig: {
						MODE: 2,
					},
				},
			},
		}),
	],
	test: {
		globals: true,
		alias: {
			vue: 'vue',
		},
		server: {
			deps: {
				inline: [
					'@webitel/ui-sdk',
					'@webitel/ui-datalist',
					'@webitel/api-services',
				],
			},
		},
		coverage: {
			enabled: true,
			reporter: 'json',
			// without `include` Vitest only reports files imported by tests,
			// so untested files would be invisible instead of 0%
			include: [
				'src/**/*.{js,ts,vue}',
			],
			exclude: [
				'**/*.d.ts',
				'**/*.{test,spec,config}.*',
				'**/{__tests__,tests,test,e2e,gen,gen-wire,locale}/**',
			],
		},
		environment: 'happy-dom',
	},
});
