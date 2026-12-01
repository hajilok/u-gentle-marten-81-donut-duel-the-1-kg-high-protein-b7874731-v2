// SPDX-License-Identifier: MIT
// Donut Duel: The 1 kg High-Protein Recipe — entry program.
//
// Writes one complete donut recipe for 1 kg of high-protein flour to
// /output/entry.txt. The recipe is fixed and deterministic: no randomness,
// no clock, no network, no input files.
//
// Usage: node main.ts  (writes /output/entry.txt)
//   MAKEFUN_OUTPUT_DIR overrides the output directory (local runs).
import { mkdirSync, writeFileSync } from 'node:fs';

const RECIPE = `High-Protein Donuts (1kg flour)
Dough: 1000g high-protein flour, 11g instant yeast, 100g sugar, 15g salt, 2 eggs (100g), 400g warm milk (35C), 80g soft butter.
Mix flour, yeast, sugar, salt. Add eggs and milk, rest 15 min so the strong flour hydrates, then knead 8-10 min until smooth; work in butter, knead 5 min more. Bulk proof 60-75 min until doubled. Roll 1.5cm thick, cut 8cm rings, proof 30-40 min until puffy; poke test: springs back slowly. Fry at 170-175C, 60-90s a side, small batches so the oil stays hot.
Toppings: (1) vanilla glaze: 150g icing sugar + 3 tbsp milk + 1 tsp vanilla; dip while warm. (2) cinnamon sugar: 100g sugar + 2 tsp cinnamon; toss warm donuts in it.
Tips: 1) Oil under 170C = greasy, over 180C = burnt outside, raw inside. 2) Never over-proof: risen donuts collapse in hot oil. 3) Drain on a wire rack, not paper, so steam escapes and the crust stays crisp.`;

if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`recipe length ${RECIPE.length} is outside the 1-1000 character gate`);
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, RECIPE + '\n');
console.log(`wrote ${OUTPUT_DIR}/entry.txt (${RECIPE.length} characters)`);
