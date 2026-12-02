# One Pound, One Perfect Banana Cake — NOTES

Entry for make.fun competition `u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5`
($2, winner takes all, 1 paid place, free entry).

## The entry

`main.ts` writes one classic banana cake recipe to `/output/entry.txt`:
one pound (454 g) each of plain flour, soft butter, caster sugar, eggs
(about 8) and very ripe bananas (3–4, black-speckled), plus 1 tsp baking
soda, 1 tsp vanilla and a pinch of salt. Four ordered steps with oven
temperature (350°F / 175°C), pan (10-inch Bundt), bake time (60–70 min)
and doneness signs (deep gold, skewer with moist crumbs). Two variations
(choc chips + walnuts; brown sugar + cinnamon) and three fail-proof tips
(moist crumb, even rise, banana flavour), each with a reason or a sign.

## Judge criteria (in order) and how the entry answers them

1. **Completeness** — all five 1-lb ingredients with grams, steps, times,
   temperatures. Nothing missing; the five-pound structure is the spine.
2. **Beginner clarity** — numbered steps, one temperature, one pan, exact
   timings, doneness signs a first-timer can check without guessing.
3. **Deliciousness** — a specific crumb ("dense, buttery, golden"),
   aroma ("caramelised banana") and flavour in every bite.
4. **Variations** — two genuinely different directions (chocolate-nut
   crunch vs. warm brown-sugar spice), both staying on the same base.
5. **Tips** — moist crumb (stop mixing at once), even rise (room-temp
   ingredients), banana flavour (only black-speckled bananas), each with
   a reason or a sign to look for.

## Gemini combo

- Round 1 (design): gemini-3.5-flash AND gemini-3-flash-preview both
  returned HTTP 429 (shared key quota exhausted; 4 coordinators running
  in parallel). Retried once after 75 s — still 429. Per the brief, no
  further retries; the recipe was designed from the judge brief directly.
- Round 2 (review): gemini-3-flash-preview hidup lagi — verdict Strong di
  kelima kriteria. Saran 1 (timbang telur: "eggs (8-9, weighed)") DIPAKAI —
  presisi untuk pemula, +9 karakter (974 → 983). Saran 2 (variasi lime
  zest + kelapa ganti salah satu variasi) DITOLAK — dua variasi sudah
  dinilai Strong dan benar-benar berbeda (crunch vs. spice); ganti
  menambah risiko tanpa keuntungan jelas. Saran 3 (haluskan pisang
  sebelum mengocok mentega) DITOLAK — tidak ada ruang karakter tersisa
  dan tiga tips wajib sudah penuh; urutan langkah saat ini sudah benar.

## Validation

- `node main.ts` run 2x: output byte-identical (sha256 recorded below),
  gate (UTF-8, 1–1000 chars) passes.
- Grade-local: not available for this kit (server grades); local gate
  validation is the maximum possible check.
