# Lola Eats: Tasks

_Last updated: 2026-12-25. Phases follow [implementation-plan.md](implementation-plan.md). Tick a box only when the owner has approved the change._

## Phase 0: Foundations

- [x] **Commit the planning docs** on `dev`. _Approved and pushed 2026-12-22._
- [x] **Add tests and a test runner.** _Approved and pushed 2026-12-24._
  - [x] Add Vitest and an `npm test` script.
  - [x] Unit tests for `computeNutrition`, `getEffectiveRecipeLines`, `estimateDailyEnergyRequirement`, `evaluateGuidelines` (`src/nutrition-utils.ts`).
  - [x] Run tests and lint in a GitHub Actions workflow on every push and pull request.
- [ ] **Branch workflow.**
  - [ ] Confirm GitHub Pages deploys from `master` only (it does today).
  - [x] Bring `dev` up to date with `master`. _Approved and pushed 2026-12-24._
  - [ ] Decide the staging address (see open questions in the implementation plan).
  - [ ] Add an approval step to the `github-pages` environment.
  - [ ] Optional: protect `master` so it only changes through an approved pull request.
- [ ] **Replace the README boilerplate.** Keep only the Lola Eats description, disclaimer, and dev instructions.

## Phase 1: Nutrition calculator for mini poodles

**1a. Correct numbers**

- [x] **Eggshell from total phosphorus.** _Approved and pushed 2026-12-24._ Counts every ingredient; "auto from meat P" labels renamed.
- [x] **Puppy Ca:P target and warning.** _Approved and pushed 2026-12-24._ Aims for 1.4:1; warns above 1.6:1 through month 3 and above 1.8:1 from month 4.
- [x] **Adult Ca:P target and warning.** _Approved and pushed 2026-12-24._ Aims for 1.1:1; gentle note above 1.2:1, warning above 2:1.
- [x] **Disclaimer wording.** _Approved and live 2026-12-24._ Says the numbers come from research and AI, in the guidelines and the page footer.
- [ ] **Ingredient data review (owner approves each change).**
  - [x] List entries that look wrong, with a proposed value and source. _In [ingredient-review.md](ingredient-review.md)._
  - [x] Owner decides the correct values and their source. _Decided 2026-12-25._
  - [ ] Put the values in the app. _Done on local `dev` 2026-12-25, waiting for the owner to review._
  - [ ] Add a source field for each ingredient. _Done on local `dev` 2026-12-25, waiting for the owner to review._
- [ ] **Raw or cooked.** Both versions of each meat, organ, fish and vegetable, with a hint on which to choose. _Done on local `dev` 2026-12-25, waiting for the owner to review._

**1b. More nutrients**

- [ ] Owner chooses which vitamins and minerals go in first.
- [ ] Add water content, fibre, vitamins and minerals per ingredient, with sources. Note whether each fibre value is crude or total dietary fibre.
- [ ] Calculate dry matter, and label every percentage with its basis. Decided: check macros, fibre, calcium and phosphorus as % of dry matter; vitamins and all other minerals per 1000 kcal.
- [ ] **Cooking water.** Ask whether it is served or poured away, and correct phosphorus and Ca:P if poured away.

**1c. Live guideline checklist**

- [ ] Hard-code the guidelines from the nutrition rules, for puppies under 14 weeks, puppies from 14 weeks, and adults, with tests.
- [ ] Show them beside the recipe, updated live: met, not yet met, too high, no data.
- [ ] Fibre: gentle note below 2%, too high above 14%.
- [ ] Keep the disclaimer visible on the same screen.

- [ ] Warn about grapes, raisins, onion, garlic and chocolate, and show the other rules added on 2026-12-25 where they apply.

**1d. Feeding calculator**

- [ ] **Puppy energy formula.** Use FEDIAF's formula, with a field for expected adult weight. _Done on local `dev` 2026-12-25, waiting for the owner to review._
- [ ] Calculate the daily feeding amount in grams from the dog's daily calories (FEDIAF, see [nutrition-rules.md](nutrition-rules.md)) and the recipe's calories.
- [ ] Decide how to combine FEDIAF's figures by age with its figures by activity for adults.
- [ ] Handle cooked weight: calories per gram change when food loses or absorbs water, so ask for the weight of the cooked batch.
- [ ] Split the daily amount by meals per day.
- [ ] State clearly beside the result: "It's a guideline only. Needs vary by activity, metabolism, age, and body condition. If you feel your pet needs more food, adjust accordingly."
- [ ] Tests for every formula.

**1e. Cost per recipe**

- [ ] Price per ingredient, entered by the owner and kept in the browser for now.
- [ ] Show the recipe's cost, and say so when a price is missing.

## Phase 2: Supabase backend and sync

- [x] Check Supabase access. _Done 2026-12-21: account reachable; one unrelated paused project ("Mileage-Lovable"); no Lola Eats project._
- [ ] Create staging and production projects (owner confirms; free tier).
- [ ] Schema: `ingredients`, `prices`, `recipes`, `recipe_lines`, with row-level security. Leave room for `dogs`.
- [ ] Sign-in for owner and partner.
- [ ] Move ingredients from `src/nutrition-data.ts` into the database.
- [ ] Sync, and import of recipes and prices saved in the browser.
- [ ] Tests for data access and RLS policies.

## Phase 3: Dog profiles and per-dog recipes

- [ ] **Add a `dogs` table** with row-level security, and link recipes to a dog.
- [ ] **Save the dog profile.** It resets to the default on reload today.
- [ ] **Multiple dogs:** add, edit, delete, switch.
- [ ] **Recipes per dog**, including assigning recipes saved in Phase 2.
- [ ] **Use or remove sex and neuter status.** Both are collected but no calculation reads them. Either use them in the energy estimate or remove them from the form.

## Phase 4: PWA

- [ ] Manifest, icons, service worker.
- [ ] Decide offline behaviour.
- [ ] Mobile-first layout pass.
- [ ] Test install on iOS and Android.

## Phase 5: Suggestions

- [ ] "What's missing" suggestions using the owner's ingredient list.
- [ ] Disclaimer on every suggestion.

## Phase 6: Other breeds and public release

- [ ] Breed-specific data.
- [ ] Public sign-up, privacy policy, terms.
- [ ] Translation, if needed.

## Later (not scheduled)

- [ ] **Regions and standards:** region setting, AAFCO and others on top of NRC 2006.
- [ ] **Ingredient availability** by country. Approach open.
- [ ] **Guidelines from new research:** an agent proposes changes from new papers, the owner approves.

## Research

- [ ] **Check Ca:P against FEDIAF.** _Checked 2026-12-22, waiting for the owner: compared with the September 2025 edition; figures and proposals are in [nutrition-rules.md](nutrition-rules.md)._
- [ ] **Check the rules against NRC 2006**, the main reference, and AAFCO. Neither has been checked directly yet.
- [ ] **Nutrient standards by region** _(later)._ Found so far: AAFCO (US), FEDIAF (EU), China GB/T 31216-2014, Australia AS 5812 (manufacturing/marketing standard; nutrient basis unclear). Japan, Brazil, the UK and others not yet checked.
- [ ] **Online ingredient database by region.** Candidates to evaluate: USDA FoodData Central (US), national/EU food composition tables (e.g. EuroFIR). Check licence, region, and whether values fit local ingredients.
- [ ] **Phosphorus loss in cooking water.** Find a source for the 40–65% range and choose the figure the app uses.
