// Rollup config for the debugduo encode-only bundle.
// Targets Node (the injected target runtime). Keeps dynamic functions intact
// (records mode is chosen at call time, so no `Function` replacement needed).
// Tree-shakes out all decoder/unpack code, minifies to a self-contained IIFE.
import terser from '@rollup/plugin-terser';

export default {
	input: 'index-encode.js',
	plugins: [
		terser({}),
	],
	output: {
		file: 'dist/index-encode.min.js',
		format: 'iife',
		sourcemap: false,
	},
};
