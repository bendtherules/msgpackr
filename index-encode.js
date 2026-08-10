// Encode-only entry for the debugduo injected bundle.
// Mirrors index.js but exposes ONLY the encoder, for tree-shaking out all
// decoder/unpack code. Installs globalThis.__debugduo_msgpackr_pack__.
import { Packr } from './pack.js';

const cache = new Map();

globalThis.__debugduo_msgpackr_pack__ = function (value, options) {
	const key = options && options.useRecords === true ? 'records' : 'plain';
	let packr = cache.get(key);
	if (!packr) {
		packr = new Packr({
			structuredClone: true,
			useRecords: key === 'records',
			mapsAsObjects: key !== 'records',
		});
		cache.set(key, packr);
	}
	return Array.from(packr.pack(value));
};
