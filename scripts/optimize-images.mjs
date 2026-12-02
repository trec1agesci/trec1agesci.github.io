// Ridimensiona le immagini sopra 1 MB (lato lungo max 1920 px) e toglie i metadati EXIF (posizione GPS, data, dispositivo).
// Il file mantiene nome ed estensione, quindi i link non cambiano.
// Uso: node scripts/optimize-images.mjs <cartella>
//   - dopo ogni build su dist/images (automatico, vedi "build" in package.json): il repository non viene toccato;
//   - a mano su public/images per alleggerire il repository.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import sharp from 'sharp';

const MAX_BYTES = 1024 * 1024;
const MAX_SIDE = 1920;
const ENCODERS = {
	'.jpg': (img) => img.jpeg({ quality: 82, mozjpeg: true }),
	'.jpeg': (img) => img.jpeg({ quality: 82, mozjpeg: true }),
	// Sopra 1 MB i PNG (di solito locandine) passano a tavolozza: molto più leggeri, differenza appena visibile.
	'.png': (img, big) => img.png({ compressionLevel: 9, palette: big, quality: 90 }),
	'.webp': (img) => img.webp({ quality: 82 }),
};

const dir = process.argv[2];
if (!dir) {
	console.error('Uso: node scripts/optimize-images.mjs <cartella>');
	process.exit(1);
}

async function* files(folder) {
	for (const entry of await readdir(folder, { withFileTypes: true })) {
		const path = join(folder, entry.name);
		if (entry.isDirectory()) yield* files(path);
		else yield path;
	}
}

let changed = 0;
for await (const file of files(dir)) {
	const encode = ENCODERS[extname(file).toLowerCase()];
	if (!encode) continue;
	const input = await readFile(file);
	const { exif, width = 0, height = 0 } = await sharp(input).metadata();
	if (!exif && input.length <= MAX_BYTES) continue;

	// rotate() applica l'orientamento EXIF prima che i metadati vengano scartati.
	let img = sharp(input).rotate();
	if (Math.max(width, height) > MAX_SIDE) img = img.resize(MAX_SIDE, MAX_SIDE, { fit: 'inside' });
	const output = await encode(img, input.length > MAX_BYTES).toBuffer();
	if (!exif && output.length >= input.length) continue;

	await writeFile(file, output);
	changed++;
	console.log(`${file}: ${Math.round(input.length / 1024)} KB → ${Math.round(output.length / 1024)} KB`);
}
console.log(`Immagini ottimizzate: ${changed}`);
