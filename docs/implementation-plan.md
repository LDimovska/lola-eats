# Lola Eats: Implementation Plan

_Last updated: 2026-12-22_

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

## Phase 1: Calculation fixes

Goal: the numbers the app shows today are right and consistent.

- The eggshell calculation counts total phosphorus, matching the Ca:P ratio in the summary and the warnings.
- Puppy recipes balanced to 2:1 no longer trigger the "high calcium" warning (warning range follows the dog's life stage).
- Ingredient data review: flag entries whose calories don't match their macros (e.g. beef muscle). **The owner decides every value change.**

**Done when:** each fix has a test, and the owner has approved any data change.

## Phase 2: Dog profiles and per-dog recipes (local)

Goal: several dogs, each with their own recipes, kept between visits.

- Data model: user → dogs → recipes → recipe lines. Designed to map 1:1 onto Supabase tables in Phase 3.
- Add / edit / delete / switch dogs.
- Recipes belong to a dog.
- Use or remove the sex and neuter-status fields.
- Stored in the browser for now.

**Done when:** profiles and recipes survive a reload, with tests for the data layer.

## Phase 3: Supabase backend and sync

Goal: data synced across devices.

- Create Supabase projects (dev and production, or a local dev stack; see open questions).
- Tables for dogs, recipes, recipe lines, ingredients; row-level security so a user only sees their own data.
- Sign-in for the owner and partner (needed for row-level security even with only two users).
- Move ingredients from the hard-coded file into the database.
- One-time import of existing browser data.

**Done when:** changes on one device appear on another, and row-level security is tested.

## Phase 4: PWA

Goal: installable on a phone, feels like an app.

- Web app manifest, icons, service worker.
- Decide what works offline (viewing saved recipes at least).
- Mobile-first layout pass (see [design-guidelines.md](design-guidelines.md)).

**Done when:** the app installs on iOS and Android home screens.

## Phase 5: Richer nutrition and suggestions

Goal: the app tells the owner what is missing and how to fix it.

- Add nutrients beyond the current set, starting with those the owner chooses (fibre is already in the spreadsheet).
- Nutrient targets per life stage, from one standard (FEDIAF to start: the home region is Macedonia, treated as EU).
- Suggestions: "add X g of Y to reach Z", using ingredients from the owner's list.
- Clear disclaimer on every suggestion.

**Done when:** a recipe that misses a target gets a concrete, tested suggestion.

## Phase 6: Regions and standards

Goal: standard and ingredients follow the user's location.

- Region setting (or detection) per user.
- Standard selection by region: AAFCO (US), FEDIAF (EU); others after research.
- Ingredient data and availability per region.

## Phase 7: Other breeds and public release

Goal: ready for other owners.

- Breed-specific data beyond mini poodles.
- Public sign-up, privacy policy, terms, prominent disclaimer.
- Translation if needed (the app is in English).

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
- Should Phase 2 (local storage) be skipped and go straight to Supabase?
