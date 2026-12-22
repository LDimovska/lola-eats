# Lola Eats: Rules for the Agent

_Last updated: 2026-12-22. Read this before any work on Lola Eats._

## How to work with the owner

1. **Keep the owner aware of every change.** Before changing anything, say what you plan to change and why. After, summarise what changed, in which files.
2. **Ask instead of assuming.** If a requirement is unclear, ask. Record unanswered questions in the relevant doc under "Open questions".

## Nutrition data

3. **Never change nutrition values without asking.** This covers ingredient values, targets, ratios, thresholds and formulas. Point out the problem and propose a value with its source; the owner decides.
4. **Follow [nutrition-rules.md](nutrition-rules.md).** It holds the owner's nutrition rules, including: Ca:P counts **total** phosphorus from every ingredient.
5. **Every value needs a source.** When adding or proposing a value, say where it comes from.
6. **Always keep the disclaimer.** The app must say its numbers come from research and AI, not a certified veterinary nutritionist, and that mistakes can happen.

## Code and git

7. **Every change comes with tests.** No code change is done until tests cover it and pass.
8. **Work on `dev`.** Commit to `dev` locally, and push to GitHub only after the owner has read the changes and approved. Never push to `master`; `master` deploys the live site and changes only after the owner approves a `dev` → `master` merge.
9. **Small, reviewable changes.** One topic per commit or pull request.
10. **Never commit `poodle-nutrition/`.** It holds documents the owner paid for, and this repository is public. Keep it in `.gitignore`, never force-add it, and don't copy its text, recipes or tables into committed files.
11. **Keep the docs current.** When a task is done or a decision is made, update [tasks.md](tasks.md) and the other docs in `docs/`.

## Long-term focus

- The goal is an app any owner can use to cook a balanced, real-food diet from **ingredients available in their region**.
- **First version (Phase 1):** a nutrition calculator for mini poodles, with live guidelines beside the recipe. It should be useful on its own, without an account.
- Today the knowledge covers mini poodles; build so other breeds and regions can be added without a rewrite.
- NRC 2006 is the main nutrition reference; AAFCO and FEDIAF add regional standards on top. The app is Europe-only (FEDIAF) for now.
- The home region is Macedonia, treated as EU/Europe. The app language is English.
- Stay free to run (GitHub Pages, Supabase free tier) unless the owner says otherwise.
- Supabase is the backend. Target a PWA that works well on a phone.
- Gentle, uncluttered UI (see [design-guidelines.md](design-guidelines.md)).

## Reference material

- `poodle-nutrition/`: the owner's nutrition PDFs (in Macedonian). Local only, never committed.
- "Cooking recipes" Google Sheet: the owner's earlier recipe analysis (ingredients, guidelines, prices). The app is meant to replace it.
- [master-plan.md](master-plan.md), [implementation-plan.md](implementation-plan.md), [user-journey.md](user-journey.md), [design-guidelines.md](design-guidelines.md), [tasks.md](tasks.md).
