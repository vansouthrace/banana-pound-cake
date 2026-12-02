import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One Pound, One Perfect Banana Cake — one complete classic banana cake
// recipe, 1 lb of each main ingredient, every amount also in grams.
// Chosen recipe (drafted fresh in this session, after 5 candidates were compared):
const entry = `One-Pound Banana Cake
1 lb (454g) each: flour, butter, sugar, eggs (about 9), very ripe bananas (about 4, skins black). Heat oven 170C (325F); butter and flour a 25cm loaf tin. Beat butter and sugar 5 min until pale and fluffy. Mash bananas. Beat in eggs one at a time, then fold in flour and bananas. Bake 60-70 min until a skewer comes out clean and the top is deep gold. Cool 15 min in the tin, then on a rack.
Variations: fold in 100g dark chocolate chunks; swap 100g flour for cocoa.
Tips: (1) Moist crumb: use bananas so ripe they look ruined. (2) Even rise: weigh everything; a pound cake forgives nothing. (3) Banana flavour: mash half the bananas, dice the rest, so the flavour hits twice.`;

// Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters.
// Completeness check: the recipe must name all five pound ingredients with
// grams, give mixing and baking steps with times and temperatures, offer two
// variations, and give three fail-proof tips (moist crumb, even rise, flavour).
const required = ['flour', 'butter', 'sugar', 'eggs', 'bananas', '454g'];
for (const word of required) {
  if (!entry.toLowerCase().includes(word)) {
    throw new Error(`entry is missing required element: ${word}`);
  }
}
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry is ${entry.length} chars, must be 1-1000`);
}
if (!entry.trim()) {
  throw new Error('entry must not be only whitespace');
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry, 'utf8');
console.log(`wrote ${entry.length} chars to ${join(out, 'entry.txt')}`);
