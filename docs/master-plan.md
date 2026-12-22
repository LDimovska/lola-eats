# Lola Eats: Master Plan

_Last updated: 2026-12-22_

## What we're building

A web app (installable as a PWA) that helps dog owners who cook real food for their dogs work out the nutrition of a recipe, without needing to research canine nutrition themselves. It shows what a recipe provides, compares it with the dog's needs, and suggests what is missing so the recipe is balanced for that dog.

## The problem

- Where we live there is no vet with a nutrition background.
- Owners who want to feed real food can buy meals from small local businesses, cook themselves, or rely on American dog-nutrition apps.
- The local businesses also take their recipes from the American apps.
- Those apps use ingredients that are hard to find in this region.

Lola Eats should build recipes from **ingredients available where the dog and owner live**.

## Who it's for

| Stage | Users |
|---|---|
| Now | Personal tool for the owner and partner, for Lola (Miniature Poodle). |
| Later | Other owners of mini poodles. |
| Long term | Owners of any breed, possibly released as a product. |

Current nutrition knowledge covers mini poodles only (see `poodle-nutrition/` and the "Cooking recipes" spreadsheet). The app should be built so other breeds can be added later without a rewrite.

## Core capabilities (target)

1. **Dog profiles:** several dogs per user, each with their own profile, saved and synced.
2. **Recipe builder:** build a recipe from a list of ingredients and see its nutrition.
3. **Per-dog recipes:** each dog has its own saved recipes.
4. **Balance suggestions:** the app says what is missing or too high for that dog and breed, and how to fix it.
5. **Regional standard:** the nutrient standard follows the user's location (AAFCO in the US, FEDIAF in the EU; other regions to research).
6. **Regional ingredients:** ingredient suggestions and data fit what can be bought in the user's region.
7. **Sync:** data stored in Supabase and available on every device.
8. **Accounts:** a single user at first; login for other users later.

## Principles

- **Honest about limits.** The app must state clearly that its suggestions come from research and AI, not from a certified veterinary nutritionist, and that mistakes can happen.
- **Gentle, not clinical.** Warnings inform without alarming.
- **Easy and uncluttered.** A first-time owner should understand the screen without reading a manual.
- **Data the user can trust.** Nutrition values change only with the owner's approval, and each value should have a known source.
- **Free to run** for now (GitHub Pages and the Supabase free tier).

## Nutrition rules already decided

The owner's full list is in [nutrition-rules.md](nutrition-rules.md). In short:

- **Ca:P uses total phosphorus**, from every ingredient.
- Eggshell powder is the calcium source and is calculated automatically. Today it uses meat phosphorus only; it will change to total phosphorus (Phase 1).
- Ca:P target: 2:1 under 12 months, 1.2:1 for adults (current app values).

## Current state (2026-12-21)

- React 19 + TypeScript + Vite single-page app, no backend, deployed to GitHub Pages from `master`.
- One dog profile (not saved), one recipe at a time, 25 hard-coded ingredients.
- Shows calories, protein, fat, carbs, calcium, phosphorus and Ca:P, plus guideline notes.
- Saved recipes and a "cook mode" stored in the browser (localStorage).
- No tests, no PWA, no accounts.
- The "Cooking recipes" spreadsheet also tracks **fibre** and **prices**, which the app does not yet.

## Tech direction

| Area | Choice | Status |
|---|---|---|
| Frontend | React + TypeScript + Vite | In place |
| App type | Progressive Web App | Decided, not built |
| Backend / database | Supabase | Decided. Account reachable; no Lola Eats project yet |
| Hosting | GitHub Pages | In place for `master` |
| Branches | `dev` for work, `master` for live after approval | Branches exist |

## Region and language

- Home region: Macedonia, treated as EU/Europe, so FEDIAF is the standard for the first version.
- App language: English.

## Out of scope for now

- Cook mode improvements (not used today; may return later).
- Breeds other than mini poodle.
- Public sign-up.
- Paid services.

## Open questions

- Confirm the measuring basis. Proposed: % of dry matter for protein, fat, carbs and fibre; amounts per 1000 kcal for minerals and vitamins.
- Which nutrients beyond the current ones go in first? The spreadsheet adds fibre; the reference recipes in `poodle-nutrition/` also track zinc, copper, iron, vitamins D and E, omega-3, and amino acids.
- Should cost per recipe (the spreadsheet's Prices sheet) be part of the app?
- Will you and your partner share the same dogs and recipes under one account, or two accounts sharing a household?
