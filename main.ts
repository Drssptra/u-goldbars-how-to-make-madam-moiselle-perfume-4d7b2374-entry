import { mkdirSync, writeFileSync } from "node:fs";

// Original inspired-by recreation from the public notes only; not the
// proprietary commercial formula. The gate allows 1-280 characters, so the
// recipe is compressed: exact drops per note, alcohol volume, maceration
// time, bottling, and safety in one dense text.
const entry =
  "Madam Moiselle-inspired original, drops/8ml alcohol. Top: bergamot6 mandarin5 orange4 orange-blossom3. Heart: Turkish-rose6 jasmine5 ylang3 mimosa2. Base: patchouli4 musk4 vanilla3 vetiver2 tonka2 opoponax1. Age dark 3-4wk; shake daily wk1; filter, bottle. Patch-test; flammable.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry);
} catch {
  writeFileSync("entry.txt", entry);
}
console.log(entry);
