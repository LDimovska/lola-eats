# Lola Eats: Nutrition Rules

_Last updated: 2026-12-22. Rules set by the owner. The agent never changes a value here without asking._

## Reference standards

- **NRC 2006** is the main scientific reference.
- **AAFCO** (US) and **FEDIAF** (Europe) publish their own standards on top of it.
- The app uses **FEDIAF** for now, because the home region is Europe. Source: [FEDIAF Nutritional Guidelines, September 2025](https://europeanpetfood.org/wp-content/uploads/2025/09/FEDIAF-Nutritional-Guidelines_2025-ONLINE.pdf). Page numbers below refer to it.
- FEDIAF's figures are recommended minimums for commercial pet food, not optimal amounts (p. 14).

## How amounts are measured

| What | Basis |
|---|---|
| Ingredient weights typed into the calculator | Grams **before cooking** |
| Recipe totals (g, mg, kcal) | The whole recipe, water included |
| Ca:P | A ratio of two weights, so it is the same with or without water |
| Protein, fat, carbohydrate and fibre checks | **% of dry matter** (the food with its water removed) |
| Vitamin and mineral checks | **Per 1000 kcal** |
| Share of calories from protein, fat and carbohydrate | % of calories |

The app must label every percentage with its basis, because the same recipe gives very different numbers on each.

### What cooking changes

- **Water lost** (meat can lose up to about 30%) makes the food lighter and each cooked gram more concentrated. It doesn't change the recipe's total calcium or phosphorus, its Ca:P, or its dry-matter percentages.
- **Phosphorus lost into the cooking water** does change Ca:P. Boiling or stewing moves 40–65% of it into the water. If the water is served with the food, the dog still gets it. If it's poured away, the food has less phosphorus and a **higher** Ca:P than the raw ingredients suggest.
- So Ca:P must describe the food **as eaten**: raw weights, corrected when cooking water is poured away.

## Calcium and phosphorus

- **Count total phosphorus**, from every ingredient, plants included.
- Growth diets must have higher calcium and phosphorus than adult diets.
- Both deficiency and excess during growth can cause skeletal problems.

| Owner's figures | Growth | Adult |
|---|---|---|
| Calcium | about 1.0–1.2% | 0.5–0.6% |
| Phosphorus | 0.8%; at least 0.9% under 14 weeks | 0.5% |
| Ca:P range | 1:1 up to FEDIAF's limit for the age (next table) | 1–1.2:1 |
| **Ca:P the app aims for** | **1.4:1** | **1.1:1** |

- The puppy target is the middle of the owner's own figures (1.1% calcium ÷ 0.8% phosphorus).
- The app warns when a puppy recipe goes above FEDIAF's limit: **1.6:1** under 14 weeks, **1.8:1** from 14 weeks. AAFCO allows up to 2:1 (as cited by the owner), but the app follows the stricter FEDIAF limit.
- The adult target sits inside the range, so rounding doesn't push a recipe past 1.2:1.
- Adult recipes between 1.2:1 and 2:1 get a gentle note. The app warns only above **2:1**, FEDIAF's adult maximum.

For comparison, FEDIAF's figures for dogs with an adult weight **up to 15 kg**, which includes mini poodles (% of dry matter, pp. 15 and 21):

| FEDIAF | Under 14 weeks | 14 weeks to adult | Adult |
|---|---|---|---|
| Calcium | 1.0–1.6% | 0.8–1.8% | 0.50–0.58% minimum, 2.5% maximum |
| Phosphorus | 0.9% minimum | 0.7% minimum | 0.40–0.46% minimum, 1.6% maximum |
| Ca:P | 1:1 to **1.6:1** | 1:1 to **1.8:1** | 1:1 to 2:1 |

The "until about 6 months" limit applies to breeds **over** 15 kg as adults: they stay at 1.6:1 until about 6 months, then may go up to 1.8:1.

## Protein

- **Minimum** 25% for puppies under 14 weeks (FEDIAF), 23% for puppies from 14 weeks, 18% for adults. No upper limit has been set.
- FEDIAF minimum: 25% under 14 weeks, 20% from 14 weeks, 18–21% for adults (the higher figure is for less active dogs).
- Mainly needed to maintain muscle mass and organ health.
- Extra protein is unnecessary and can strain the kidneys of dogs with existing health issues.

## Fat

- **Minimum 8.5% for puppies, 8% for adults. Maximum 20%.**
- 8.5% is also FEDIAF's growth minimum. Its adult minimum is 5.5%, and it sets no maximum.
- Necessary for energy and absorption of fat-soluble vitamins.
- Supplying omega fatty acids supports the absorption of vitamins A, D, E and K.

## Carbohydrates

- 10–30%. Up to 50% of calories is acceptable.
- Not essential, but serve as an energy source.

## Fibre

- **Not an essential nutrient**, but useful for keeping stools consistent.
- Most commercial diets have between 2% and 5%.
- **Below 2%:** a gentle note, not an unmet requirement. This replaces the earlier 2.5–4.5% minimum.
- **Maximum 14%.**
- The owner treats crude fibre and fibre as the same, so the app shows one fibre number.
- Caution: laboratories measure them differently. "Crude fibre" (pet food labels) misses most soluble fibre, so "total dietary fibre" (most human food databases) reads higher for the same food. The source of each fibre value must say which one it is.

## Puppies: vitamins and minerals

- Puppies need higher levels of iron, zinc, copper, sodium, B-complex and vitamin E (at least 50 IU/kg dry matter) for immune and cognitive development.
- The vitamin E figure matches FEDIAF's growth minimum (5 IU per 100 g dry matter, p. 15).

## Open points

For the owner to decide:

1. **Basis for calcium and phosphorus.** They are minerals (checked per 1000 kcal), but the figures above are % of dry matter. Proposed: check these two as % of dry matter, and all other minerals per 1000 kcal.
2. **Calcium under 14 weeks.** Aiming for 1.4:1 with at least 0.9% phosphorus gives about 1.26% calcium, just above the 1.0–1.2% range. Proposed: allow up to FEDIAF's 1.6% at that age.

Need research first:

3. **Cooking water.** Which loss should the app use when the water is poured away, within the 40–65% range?
4. **Source of the owner's figures.** They come from the "Cooking recipes" spreadsheet, whose References tab lists an AAFCO document. NRC 2006 and AAFCO have not been checked directly yet.
