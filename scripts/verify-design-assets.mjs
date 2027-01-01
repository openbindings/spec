import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

// Lift display export (above 32 px), identity revision 2.
// https://github.com/openbindings/project/blob/1236a51f78ee5a236cca892eb0da31afdc4a5d54/design/assets/generated/openbindings-glyph.svg
const displayDigest = '457c5c64d54a9c18ed6012bc61c3057273b9467dc5ee4ae49581185da5b8c5c4';

for (const [path, color] of [
  ['icon.svg', 'black'],
  ['icon-dark.svg', 'white'],
]) {
  const source = await readFile(new URL(`../${path}`, import.meta.url), 'utf8');
  // Only the root color differs between the standalone GitHub images.
  const normalized = source.replaceAll('\r\n', '\n');
  const master = normalized.replace(`<svg color="${color}" `, '<svg ');
  if (master === normalized || createHash('sha256').update(master).digest('hex') !== displayDigest) {
    throw new Error(`${path} must match the Lift display export with color="${color}"`);
  }
}

// Endpin Long Neck, from endpin/design@468bee2412a3eb6bce3dfc520e23c713c0757cb7
// brand/endpin/generated/Endpin-artwork.zip (black and white SVG exports).
for (const [path, digest] of [
  ['sponsors/endpin.svg', '303bf1e76a371eb0acadccfd9ba46e7f8966ba2505fe56630f67a851611ff84b'],
  ['sponsors/endpin-dark.svg', '5a4a6b6365485a7c8c21cb27a3ca52155ba1771a18f74bbe49d866b62a098fd2'],
]) {
  const svg = await readFile(new URL(`../${path}`, import.meta.url), 'utf8');
  if (createHash('sha256').update(svg.replaceAll('\r\n', '\n')).digest('hex') !== digest) {
    throw new Error(`${path} must match the Endpin Long Neck export`);
  }
}

const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
for (const fragment of [
  'srcset="icon-dark.svg"',
  'srcset="sponsors/endpin-dark.svg"',
  'src="sponsors/endpin.svg" alt="Endpin"',
  'href="https://endpin.co/"',
  '<img alt="" src="icon.svg" width="80" height="80">',
  'One interface. Any binding.',
  'Describe what a service does separately from how you access it.',
]) {
  if (!readme.includes(fragment)) {
    throw new Error(`README identity presentation is missing: ${fragment}`);
  }
}

for (const legacyTagline of ['one interface · limitless bindings', 'one interface, limitless bindings']) {
  if (readme.toLowerCase().includes(legacyTagline)) {
    throw new Error(`README retains a legacy OpenBindings tagline: ${legacyTagline}`);
  }
}

console.log('design assets: Lift revision 2 and verbal identity revision 1 current');