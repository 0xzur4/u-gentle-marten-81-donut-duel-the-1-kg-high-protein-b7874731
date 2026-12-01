// main.ts — writes one complete donut recipe to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (default /output). The recipe is built on 1 kg of high-protein flour and must
// stay within the sealed gate: UTF-8 text of 1 to 1000 characters.
// Baker's percentages (flour = 100%): yeast 1.1%, sugar 12%, salt 1.6%,
// eggs 15%, milk 48%, butter 9%. Total dough about 1867 g, about 24 donuts.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Cloud-Soft Donuts: 1 kg high-protein flour, 24
DOUGH: flour 1000 g, instant yeast 11 g, sugar 120 g, salt 16 g, eggs 3 (150 g), milk 480 ml, butter 90 g, vanilla 2 tsp.
1 MIX flour, yeast, sugar, salt; add eggs, warm milk (35 C), vanilla; knead 8 min.
2 Add softened butter; knead 8-10 min to elastic, windowpane passes.
3 PROOF 1: cover, 60-75 min, 27-30 C, until doubled.
4 Roll 1.5 cm thick, cut 8 cm rings, 3 cm holes. Rest 20 min.
5 PROOF 2: 30-40 min until puffy, poke springs back slowly.
6 FRY in 5 cm oil, 175-180 C, 60-75 sec a side, golden; drain on a rack.
TOPPING A Vanilla glaze: 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm.
TOPPING B Cinnamon sugar: 150 g sugar, 2 tsp cinnamon; brush 30 g melted butter, toss warm.
TIPS: 1 Oil under 175 C soaks in, donuts turn greasy; over 180 C burns outside, raw inside. 2 Never over-proof: fry at the slow spring-back, not when a ring collapses as you lift it. 3 Cool 5 min on a rack before glazing so it sticks and crumbs stay soft.`;

// Guard: the sealed scorer only accepts 1 to 1000 characters.
const chars = [...recipe].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`recipe is invalid: ${chars} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Write with no trailing newline, so the file is exactly the recipe text.
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
