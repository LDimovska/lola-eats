# Lola Eats: Tasks

_Last updated: 2026-12-22. Phases follow [implementation-plan.md](implementation-plan.md). Tick a box only when the owner has approved the change._

## Phase 0: Foundations

- [ ] **Commit the planning docs** on `dev`.
- [ ] **Add tests and a test runner.**
  - [ ] Add Vitest and an `npm test` script.
  - [ ] Unit tests for `computeNutrition`, `getEffectiveRecipeLines`, `estimateDailyEnergyRequirement`, `evaluateGuidelines` (`src/nutrition-utils.ts`).
  - [ ] Run tests and lint in a GitHub Actions workflow on every push and pull request.
- [ ] **Branch workflow.**
  - [ ] Confirm GitHub Pages deploys from `master` only (it does today).
  - [ ] Bring `dev` up to date with `master` (it lacks the Pages deployment commit).
  - [ ] Decide the staging address (see open questions in the implementation plan).
  - [ ] Add an approval step to the `github-pages` environment.
  - [ ] Optional: protect `master` so it only changes through an approved pull request.
- [ ] **Replace the README boilerplate.** Keep only the Lola Eats description, disclaimer, and dev instructions.

## Phase 1: Calculation fixes

- [ ] **Eggshell from total phosphorus.** `getEffectiveRecipeLines` counts meat/organ phosphorus only; change it to count every ingredient, like the summary and warnings already do. Rename the "auto from meat P" labels.
- [ ] **Puppy Ca:P warning.** A puppy recipe auto-balanced to 2:1 can show 2.06 after rounding and trigger "high calcium". Make the warning range depend on life stage. Example to test: 8-month puppy, 100 g chicken thigh + auto eggshell.
- [ ] **Ingredient data review (owner approves each change).**
  - [ ] List ingredients whose calories don't match protein×4 + fat×9 + carbs×4 (e.g. beef muscle: 250 kcal listed vs 158 from macros; same value in the spreadsheet).
  - [ ] Owner decides the correct values and their source.
  - [ ] Add a source field for each ingredient.

## Phase 2: Dog profiles and per-dog recipes

- [ ] **Data model** for dogs, recipes, recipe lines that maps onto Supabase tables later.
- [ ] **Persist the dog profile across reloads.** It resets to the default today.
- [ ] **Multiple dogs:** add, edit, delete, switch.
- [ ] **Recipes per dog.**
- [ ] **Use or remove sex and neuter status.** Both are collected but no calculation reads them. Either use them in the energy estimate or remove them from the form.
- [ ] Migrate existing localStorage recipes to the new model.

## Phase 3: Supabase backend

- [x] Check Supabase access. _Done 2026-12-21: account reachable; one unrelated paused project ("Mileage-Lovable"); no Lola Eats project._
- [ ] Create staging and production projects (owner confirms; free tier).
- [ ] Schema: `dogs`, `recipes`, `recipe_lines`, `ingredients`, with row-level security.
- [ ] Sign-in for owner and partner.
- [ ] Move ingredients from `src/nutrition-data.ts` into the database.
- [ ] Sync and import of existing browser data.
- [ ] Tests for data access and RLS policies.

## Phase 4: PWA

- [ ] Manifest, icons, service worker.
- [ ] Decide offline behaviour.
- [ ] Mobile-first layout pass.
- [ ] Test install on iOS and Android.

## Phase 5: Nutrition and suggestions

- [ ] Owner chooses the next nutrients to add (fibre first? zinc, copper, iron, vitamin D/E, omega-3?).
- [ ] Settle the open points in [nutrition-rules.md](nutrition-rules.md).
- [ ] Confirm the basis: % of dry matter for macros and fibre, per 1000 kcal for minerals and vitamins.
- [ ] Add moisture and fibre per ingredient, with sources (needed to calculate dry matter).
- [ ] Turn the nutrition rules into checks, with tests.
- [ ] Nutrient targets per life stage from the chosen standard.
- [ ] "What's missing" suggestions using the owner's ingredient list.
- [ ] Disclaimer on every suggestion.

## Phase 6: Regions and standards

- [ ] Region setting per user.
- [ ] Standard per region (AAFCO, FEDIAF, others).
- [ ] Regional ingredient lists.

## Phase 7: Other breeds and release

- [ ] Breed-specific data.
- [ ] Public sign-up, privacy policy, terms.
- [ ] Translation, if needed.

## Research

- [ ] **Ca:P targets.** Owner chose 2:1 for puppies; check it against FEDIAF's growth limits, and confirm the adult target. See the open points in [nutrition-rules.md](nutrition-rules.md).
- [ ] **Nutrient standards by region.** Found so far: AAFCO (US), FEDIAF (EU; 2024 edition), China GB/T 31216-2014, Australia AS 5812 (manufacturing/marketing standard; nutrient basis unclear), NRC 2006 (scientific basis behind AAFCO and FEDIAF). Japan, Brazil, the UK and others not yet checked. Get FEDIAF 2024 adult and growth tables.
- [ ] **Online ingredient database by region.** Candidates to evaluate: USDA FoodData Central (US), national/EU food composition tables (e.g. EuroFIR). Check licence, region, and whether values fit local ingredients.
- [ ] **Phosphorus loss in cooking water.** Decide whether the app asks if the cooking water is kept.
