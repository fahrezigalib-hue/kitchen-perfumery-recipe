// make.fun entry — gate: 1-800 characters, one DIY kitchen perfume recipe.
// Entry text below is the submitted line; this header does not affect output.
// Safety note in the entry: patch-test first, avoid broken skin.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "Inspired-by La Vie Est Belle, kitchen edition (not a dupe): 10 ml fractionated coconut oil + 4 drops blackcurrant bud absolute (or cassis leaf), 3 drops pear accord/fragrance oil, 5 drops iris (orris) or violet leaf, 6 drops jasmine absolute, 4 drops orange blossom, 3 drops patchouli, 5 drops praline/vanilla extract, 2 drops tonka bean absolute. Roll bottle between palms, rest 7 days dark, shake daily. Dab wrists/neck; patch-test first, keep off broken skin, stop if itching. Sweet pear-praline opens, iris-jasmine heart, warm vanilla-tonka drydown — cozy, giftable, pennies per bottle.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n");
