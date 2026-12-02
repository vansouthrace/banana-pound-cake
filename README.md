[![competition](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5.svg)](https://make.fun/competitions/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![rank](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/vansouthrace/banana-pound-cake/rank.svg)](https://make.fun/competitions/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![reward](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/vansouthrace/banana-pound-cake/reward.svg)](https://make.fun/competitions/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)

# One Pound, One Perfect Banana Cake

Entry for the make.fun bounty [One Pound, One Perfect Banana Cake](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5): one complete classic banana cake recipe built on one pound each of flour, butter, sugar, eggs and very ripe bananas, every amount also in grams, with mixing and baking steps, two variations and three fail-proof tips.

## The entry

> One-Pound Banana Cake
> 1 lb (454g) each: flour, butter, sugar, eggs (about 9), very ripe bananas (about 4, skins black). Heat oven 170C (325F); butter and flour a 25cm loaf tin. Beat butter and sugar 5 min until pale and fluffy. Mash bananas. Beat in eggs one at a time, then fold in flour and bananas. Bake 60-70 min until a skewer comes out clean and the top is deep gold. Cool 15 min in the tin, then on a rack.
> Variations: fold in 100g dark chocolate chunks; swap 100g flour for cocoa.
> Tips: (1) Moist crumb: use bananas so ripe they look ruined. (2) Even rise: weigh everything; a pound cake forgives nothing. (3) Banana flavour: mash half the bananas, dice the rest, so the flavour hits twice.

## How it works

`main.ts` (Node 22, stdlib only) validates the recipe against the gate — UTF-8 text, 1 to 1000 characters, all five pound ingredients present with gram amounts — then writes it to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`).

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## Why this recipe

A pound cake lives or dies on its ratios, so the entry keeps the classic 1 lb each and weighs everything — then earns its place with the tips: bananas so ripe they look ruined, and half mashed, half diced so the banana flavour hits twice.

## License

MIT
