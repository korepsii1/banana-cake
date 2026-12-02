// One Pound, One Perfect Banana Cake
// (u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
// Writes one classic banana cake recipe to /output/entry.txt.
// One pound each of flour, butter, sugar, eggs and very ripe bananas,
// amounts repeated in grams, steps with times and temperatures,
// two variations and three fail-proof tips.
// Gate: UTF-8, 1-1000 characters, not only white space.
// Deterministic: the entry text is fixed. No network, no input, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `ONE POUND, ONE PERFECT BANANA CAKE
1 lb (454 g) each: plain flour, soft butter, sugar, eggs (8-9, weighed), very ripe bananas (3-4, black-speckled). Plus 1 tsp baking soda, 1 tsp vanilla, pinch of salt.
1. Heat oven to 350°F (175°C). Butter and flour a 10-in Bundt tin.
2. Cream butter and sugar 4 min till pale. Beat in eggs one at a time, then vanilla.
3. Mash bananas with a fork, keeping lumps. Fold in bananas, then flour, soda and salt; stir till streak-free.
4. Bake 60-70 min till deep gold; a skewer comes out with moist crumbs, not batter. Cool 10 min, turn out.
Dense, buttery, golden crumb, caramelised-banana aroma; every bite tastes of ripe banana.
VARIATIONS: (1) Fold in 100 g choc chips, walnuts. (2) Swap half the sugar for brown, add 1 tsp cinnamon.
TIPS: (1) Moist crumb: stop once flour disappears - overmixing toughens it. (2) Even rise: room-temp eggs and butter or it curdles. (3) Banana flavour: black-speckled bananas only - yellow ones taste of nothing.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
