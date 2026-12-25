# Lola Eats: Nutrition Rules

_Last updated: 2026-12-25. Rules set by the owner. The agent never changes a value here without asking._

## Reference standards

- **NRC 2006** is the main scientific reference.
- **AAFCO** (US) and **FEDIAF** (Europe) publish their own standards on top of it.
- The app uses **FEDIAF** for now, because the home region is Europe. Source: [FEDIAF Nutritional Guidelines, September 2025](https://europeanpetfood.org/wp-content/uploads/2025/09/FEDIAF-Nutritional-Guidelines_2025-ONLINE.pdf). Page numbers below refer to it.
- FEDIAF's figures are recommended minimums for commercial pet food, not optimal amounts (p. 14).

## How amounts are measured

| What | Basis |
|---|---|
| Ingredient weights typed into the calculator | Grams **before cooking** with the raw ingredient. If the food was weighed after cooking, the cooked ingredient |
| Recipe totals (g, mg, kcal) | The whole recipe, water included |
| Ca:P | A ratio of two weights, so it is the same with or without water |
| Protein, fat, carbohydrate, fibre, **calcium and phosphorus** checks | **% of dry matter** (the food with its water removed) |
| Vitamin and all other mineral checks | **Per 1000 kcal** |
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
| Calcium | about 1.0–1.2%; up to 1.6% under 14 weeks | 0.5–0.6% |
| Phosphorus | 0.8%; at least 0.9% under 14 weeks | 0.5% |
| Ca:P range | 1:1 up to FEDIAF's limit for the age (next table) | 1–1.2:1 |
| **Ca:P the app aims for** | **1.4:1** | **1.1:1** |

- The puppy target is the middle of the owner's own figures (1.1% calcium ÷ 0.8% phosphorus).
- The app warns when a puppy recipe goes above FEDIAF's limit: **1.6:1** under 14 weeks, **1.8:1** from 14 weeks. AAFCO allows up to 2:1 (as cited by the owner), but the app follows the stricter FEDIAF limit.
- The app stores age in whole months, so it keeps the stricter 1.6:1 limit through month 3 (14 weeks is about 3.2 months).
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

## Minerals: absorption and limits

- **Too much calcium reduces absorption of zinc, copper and iron.** Reaching their minimums isn't enough when calcium is very high. Sources: FEDIAF p. 25, [3], [5].
- **Grains and legumes reduce mineral absorption too**, because they contain phytate. Treat a recipe that only just meets a mineral minimum with caution. Sources: FEDIAF pp. 21 and 25, [3], [5].
- **Minimums are not exact.** Many come from older studies on laboratory dogs, and some minerals have no known safe upper limit. The app must never show "no limit known" as "safe". Source: [3].

- **Puppies can't block excess calcium.** They absorb a smaller share when food has more, but still a lot: growing Miniature Poodles absorbed 70–96% from low-calcium food (0.05–0.33%) and 28–53% from food with 1.1–3.3%. This supports keeping the upper calcium limits for puppies. Source: [2], citing Nap and others, 1993.
- **Adult dogs absorb only a small part of some minerals.** From one high-calcium dry food: about 10% of the calcium, 9% of the iron, 12% of the zinc and 23% of the copper. The study used 15 older beagles, so the app doesn't use these numbers in calculations. Source: [2].

## Vitamin E and fish oil

- More fish oil means more vitamin E is needed. FEDIAF gives no exact amount. Source: FEDIAF p. 27.
- Vitamin E should rise with polyunsaturated fat, at a ratio of at least 0.6:1. The paper doesn't state the units, so **the app must not use this number until another source confirms it**. Source: [4].

## Daily energy

- All formulas use body weight in kg to the power 0.75 (kg^0.75). They are starting points: adjust to the dog's weight and body condition.
- **Puppies, 8 weeks to 1 year** (FEDIAF p. 56): kcal per day = (254.1 − 135 × current weight ÷ expected adult weight) × current weight^0.75. A 3 kg puppy that will weigh 6 kg needs about 425 kcal.
- **Adults** (FEDIAF p. 54), kcal per kg^0.75:

| Age | Average | Range |
|---|---|---|
| 1–2 years | 130 | 125–140 |
| 3–7 years | 110 | 95–130 |
| Over 7 years | 95 | 80–120 |

- **Never feed puppies unlimited food.** Source: FEDIAF p. 55.

## Foods to block or warn about

Source: FEDIAF pp. 67–70. Weights are per kg of the dog's body weight.

| Food | Reported harm |
|---|---|
| Grapes and raisins | Kidney failure. Lowest reported: 2.8 g raisins or 19.6 g grapes per kg. Severity doesn't seem to depend on the amount |
| Onion, raw or cooked | Damages red blood cells. From 5–10 g per kg |
| Garlic | Damages red blood cells. About 5 g per kg daily for 7 days |
| Chocolate and cocoa | Theobromine poisoning. Dark and baking chocolate are the most dangerous |

The lowest reported amounts are not safe limits. The app treats any amount as a warning.

## Fish

- Limit how often fish is the main ingredient. In commercial foods, more fish meant more arsenic, and mercury rose with it. The study gives no safe amount for home cooking. Source: [5].

## Cooking method

- Prefer gentle cooking, such as steaming or boiling. Chicken steamed at about 93 °C had the most digestible protein, slightly ahead of raw. A beef study cited there scored boiled meat above roasted or grilled. Source: [8], a small study on roosters, paid for by a pet food company.

## Supplements

- Don't rely on supplement claims. Evidence for herbal extracts was insufficient, and only 2 of 13 probiotic products had accurate labels. Source: [4], a 2005 review.
- That review lists garlic among herbs said to have benefits, without good evidence. The garlic warning above stays.

## What the app may claim

- Never claim that a recipe treats, prevents or cures a disease. EU law forbids it on pet food labels, and the app follows the same rule. Source: [6], Article 13.

## Sources

Numbers follow the owner's list of papers. FEDIAF is linked at the top.

- [2] [Mineral and trace element absorption from dry dog food by dogs](https://doi.org/10.1093/jn/132.6.1670S), Kastenmayer and others, 2002. By Nestlé, a pet food maker.
- [3] [The art of establishing mineral tolerances of dogs and cats](https://pmc.ncbi.nlm.nih.gov/articles/PMC11161897/), Fahey and others, 2024. Most authors work for pet food companies.
- [4] [Nutrition and health of dogs and cats: evolution of petfood](https://doi.org/10.1007/s11259-005-0010-8), Bontempo, 2005.
- [5] [Mineral analysis of complete dog and cat foods in the UK](https://pmc.ncbi.nlm.nih.gov/articles/PMC5719410/), Davies and others, 2017.
- [6] [Regulation (EC) No 767/2009](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32009R0767).
- [8] [Chicken-based ingredients differing by processing method](https://pmc.ncbi.nlm.nih.gov/articles/PMC6396239/), 2018.

## Open points (need research first)

1. **Cooking water.** Which loss should the app use when the water is poured away, within the 40–65% range?
2. **Source of the owner's figures.** They come from the "Cooking recipes" spreadsheet, whose References tab lists an AAFCO document. NRC 2006 and AAFCO have not been checked directly yet.
3. **Vitamin E to polyunsaturated fat.** Confirm the 0.6:1 ratio and its units.
