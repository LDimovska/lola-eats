# Lola Eats: Implementation Plan

_Last updated: 2026-12-25_

The order we build in. Each phase ends with a working app on `dev`, reviewed by the owner, then merged to `master`. Detailed tasks are in [tasks.md](tasks.md).

No deadline; phases are done in order unless the owner reprioritises.

---

## Phase 0: Foundations

Goal: a safe base to build on.

- Planning docs (this folder) and `CLAUDE.md` pointing the agent to [rules.md](rules.md).
- Test setup (Vitest) with tests for the existing calculation functions.
- Branch workflow: all work on `dev`; `master` only after owner approval. GitHub Pages keeps deploying from `master` only.
- README: remove the Vite template text.

**Done when:** tests run in CI on every push, docs are committed on `dev`.

## Phase 1: Nutrition calculator for mini poodles

Goal: a complete, useful calculator on its own. The owner builds a recipe and sees, on the same screen, its nutrition next to the guidelines, with each guideline marked off as the recipe meets it. No account and no backend.

**1a. Correct numbers**

- The eggshell calculation counts total phosphorus, like the rest of the app.
- Ca:P targets and warnings follow the dog's life stage.
- Ingredient data review: flag entries whose calories don't match their macros (e.g. beef muscle). **The owner decides every value change.**
- Raw and cooked weights are clear for every ingredient. Five entries hold cooked values today (rice, sweet potato, peas, pumpkin, boiled egg).

**1b. More nutrients**

- Add water content, fibre, vitamins and minerals per ingredient, each with a source and approved by the owner. The app has none of these today, so this is the largest part of the phase.
- Show the share of protein, fat and carbohydrate, Ca:P, fibre, vitamins and minerals.
- Label every percentage as dry matter, calories or total weight (see [nutrition-rules.md](nutrition-rules.md)).
- Correct phosphorus when the cooking water is poured away.

**1c. Live guideline checklist**

- Guidelines shown beside the recipe and updated as ingredients change: met, not yet met, too high, or no data.
- Guidelines are hard-coded from [nutrition-rules.md](nutrition-rules.md), for puppies under 14 weeks, puppies from 14 weeks, and adults.
- An ingredient with missing data shows as "no data", never as zero.
- Disclaimer always visible.

**1d. Feeding calculator**

- Daily feeding amount in grams, from FEDIAF's energy figures and the recipe's calories.
- States that it's a guideline only and that needs vary by activity, metabolism, age and body condition.

**1e. Cost per recipe**

- The owner enters a price per ingredient; the app shows the cost of the recipe.
- Prices are kept in the browser until Phase 2.

**Done when:** a recipe can be built and checked against every guideline on one screen, its cost is shown, each calculation has a test, and the owner has approved all data.

## Phase 2: Supabase backend and sync

Goal: data synced across devices.

- Create Supabase projects (dev and production, or a local dev stack; see open questions).
- Tables for ingredients, prices, recipes and recipe lines; row-level security so a user only sees their own data. Designed so dogs can be added in Phase 3.
- Sign-in for the owner and partner (needed for row-level security even with only two users).
- Move ingredients from the hard-coded file into the database.
- One-time import of recipes and prices saved in the browser.

**Done when:** changes on one device appear on another, and row-level security is tested.

## Phase 3: Dog profiles and per-dog recipes

Goal: several dogs, each with their own recipes, stored in the database.

- Data model: user → dogs → recipes → recipe lines.
- Add / edit / delete / switch dogs.
- Recipes belong to a dog; recipes saved in Phase 2 are assigned to one.
- Guidelines follow the selected dog's life stage.
- Use or remove the sex and neuter-status fields.

**Done when:** profiles and recipes are synced across devices, with tests for the data layer.

## Phase 4: PWA

Goal: installable on a phone, feels like an app.

- Web app manifest, icons, service worker.
- Decide what works offline (viewing saved recipes at least).
- Mobile-first layout pass (see [design-guidelines.md](design-guidelines.md)).

**Done when:** the app installs on iOS and Android home screens.

## Phase 5: Suggestions

Goal: the app tells the owner how to fix what the checklist shows is missing.

- Suggestions: "add X g of Y to reach Z", using ingredients from the owner's list.
- Clear disclaimer on every suggestion.

**Done when:** a recipe that misses a target gets a concrete, tested suggestion.

## Phase 6: Other breeds and public release

Goal: ready for other owners, in Europe first.

- Breed-specific data beyond mini poodles.
- Public sign-up, privacy policy, terms, prominent disclaimer.
- Translation if needed (the app is in English).

## Later: Regions and standards

Not scheduled. The app is Europe-only (FEDIAF) for now.

- NRC 2006 stays the main reference; regional standards (AAFCO, FEDIAF, others) are applied on top.
- Region setting per user.
- Ingredient data and availability. The owner wants this, but the approach is open, because ingredients vary by country, not only by region.

## Later: Guidelines updated from new research

Not scheduled. An agent reads newly published papers and proposes guideline changes with their sources. The owner approves each one before it reaches the app.

---

## Environments (proposed)

| | Frontend | Database |
|---|---|---|
| Local | `npm run dev` on the owner's Mac | Staging project, or a local Supabase stack (needs Docker) |
| Staging | `dev` branch, on its own preview address | Free Supabase project "staging" |
| Production | `master` branch, GitHub Pages | Free Supabase project "production" |

- GitHub: a required-reviewer rule on the `github-pages` environment makes each live deploy wait for the owner's approval. Free for public repositories.
- Supabase: the free plan allows two active projects; paused ones don't count. Staging and production use both, so the existing paused project must stay paused. Built-in branching needs the paid Pro plan.
- Free Supabase projects pause after about a week without activity.

## Open questions affecting the plan

- **Staging address:** a `/dev/` folder on the same GitHub Pages site, or a separate free host (Cloudflare Pages, Netlify, Vercel). A folder shares browser storage with the live app, so saved data and the PWA could clash; a separate host avoids that.
- **Sign-in method** for you and your partner: email magic link, Google, or password.
- **Vitamins and minerals for Phase 1:** which ones first? Proposed: those named in the nutrition rules (iron, zinc, copper, sodium, B vitamins, vitamin E), plus vitamins A and D.
- **Prices:** in denars or euros, and per kg or per package?
- **Ingredient availability by country.** One possible start: tag each ingredient with the countries where an owner has confirmed they can buy it, beginning with Macedonia.
