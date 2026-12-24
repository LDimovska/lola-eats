# Lola Eats: Ingredient Review

_Last updated: 2026-12-24. Proposals only: **no value in the app has changed.** The owner decides each one._

## How to read the tables

- All figures are per 100 g. "165 → **120**" means the app has 165 now and 120 is proposed. A single number means they already agree.
- The source number links to the food in [USDA FoodData Central](https://fdc.nal.usda.gov/) (SR Legacy, 2018), which is public domain.
- USDA describes American foods. European products can differ, so a packet label or a national food table is better where we have one.

## Main finding

Weights are entered **before cooking**, but several meats labelled "raw", or not labelled, hold values that match **cooked** meat:

| App entry | Almost identical to USDA's |
|---|---|
| Chicken breast "(raw)" | [Chicken breast, roasted](https://fdc.nal.usda.gov/food-details/171477/nutrients): 165 kcal, 31.0 g protein, 3.6 g fat |
| Beef neck | [Beef chuck arm, braised](https://fdc.nal.usda.gov/food-details/168667/nutrients): 302 kcal, 30.1 g protein, 19.2 g fat |
| Salmon with skin | [Farmed salmon, cooked](https://fdc.nal.usda.gov/food-details/175168/nutrients): 206 kcal, 22.1 g protein, 12.4 g fat |

Cooked meat has lost water, so each gram holds more. With raw weights, the app therefore shows **more calories and protein than the dog gets**. For example, 200 g of raw chicken breast shows 330 kcal instead of about 240.

Phosphorus changes little, except for chicken heart, so eggshell amounts will mostly stay close to today's.

## A. Meat, organs and fish: replace with raw values

| Ingredient | kcal | Protein g | Fat g | Carbs g | Ca mg | P mg | Source |
|---|---|---|---|---|---|---|---|
| Chicken breast (raw) | 165 → **120** | 31.0 → **22.5** | 3.6 → **2.6** | 0.0 | 12 → **5** | 220 → **213** | [171077](https://fdc.nal.usda.gov/food-details/171077/nutrients) |
| Chicken thigh (raw, no skin) | 180 → **121** | 20.0 → **19.7** | 11.0 → **4.1** | 0.0 | 12 → **7** | 200 → **185** | [173627](https://fdc.nal.usda.gov/food-details/173627/nutrients) |
| Chicken liver (raw) | 140 → **119** | 21.0 → **16.9** | 5.0 → **4.8** | 2.0 → **0.7** | 12 → **8** | 300 → **297** | [171060](https://fdc.nal.usda.gov/food-details/171060/nutrients) |
| Chicken heart (raw) | 153 | 16.0 → **15.6** | 9.0 → **9.3** | 0.5 → **0.7** | 12 | 250 → **177** | [171458](https://fdc.nal.usda.gov/food-details/171458/nutrients) |
| Beef heart (raw) | 160 → **112** | 20.0 → **17.7** | 8.0 → **3.9** | 0.0 → **0.1** | 10 → **7** | 200 → **212** | [168625](https://fdc.nal.usda.gov/food-details/168625/nutrients) |
| Beef muscle (raw, lean) | 250 → **137** | 26.0 → **21.4** | 6.0 → **5.0** | 0.0 | 10 → **9** | 200 → **198** | [171790](https://fdc.nal.usda.gov/food-details/171790/nutrients) |
| Beef neck (would be labelled raw) | 299 → **244** | 30.0 → **19.2** | 19.0 → **18.0** | 0.0 | 10 → **17** | 181 → **174** | [169491](https://fdc.nal.usda.gov/food-details/169491/nutrients) |
| Salmon with skin (would be labelled raw, farmed) | 200 → **208** | 22.0 → **20.4** | 12.0 → **13.4** | 0.0 | 15 → **9** | 245 → **240** | [175167](https://fdc.nal.usda.gov/food-details/175167/nutrients) |

- **Beef muscle:** 250 kcal can't be right, because its own protein and fat add up to about 158. The proposal uses minced beef with 5% fat, the closest to the app's 6%.
- **Beef neck:** USDA has no raw neck. The proposal is raw chuck arm with its fat, the raw form of the cut the app's values match. Well-trimmed meat is much leaner: [132 kcal and 4.2 g fat](https://fdc.nal.usda.gov/food-details/174051/nutrients).
- **Salmon:** USDA's entry doesn't mention skin. Wild salmon is leaner: [142 kcal and 6.3 g fat](https://fdc.nal.usda.gov/food-details/173686/nutrients).
- **Beef heart, chicken thigh and chicken liver:** the app's values match neither the raw nor the cooked USDA entry well, so their origin is unclear.

## B. Plants with cooked values: add raw versions

| Ingredient | kcal | Protein g | Fat g | Carbs g | Ca mg | P mg | Source |
|---|---|---|---|---|---|---|---|
| White rice, dry | 130 → **365** | 2.5 → **7.1** | 0.3 → **0.7** | 28.0 → **80.0** | 10 → **28** | 40 → **115** | [169756](https://fdc.nal.usda.gov/food-details/169756/nutrients) |
| Sweet potato, raw | 90 → **86** | 2.0 → **1.6** | 0.1 | 21.0 → **20.1** | 30 | 45 → **47** | [168482](https://fdc.nal.usda.gov/food-details/168482/nutrients) |
| Green peas, raw | 84 → **81** | 5.4 | 0.2 → **0.4** | 15.6 → **14.4** | 25 | 100 → **108** | [170419](https://fdc.nal.usda.gov/food-details/170419/nutrients) |
| Pumpkin, raw | 40 → **26** | 0.9 → **1.0** | 0.1 | 10.5 → **6.5** | 21 | 44 | [168448](https://fdc.nal.usda.gov/food-details/168448/nutrients) |
| Butternut squash, raw | 40 → **45** | 0.9 → **1.0** | 0.1 | 10.5 → **11.7** | 21 → **48** | 44 → **33** | [169295](https://fdc.nal.usda.gov/food-details/169295/nutrients) |

- **Rice matters most.** Dry rice typed in today counts for about a third of its real calories.
- **Pumpkin and butternut** share one entry that mixes the two: calories from cooked butternut, calcium and phosphorus from raw pumpkin. Proposed: two separate entries.
- **Saved recipes:** changing the rice entry in place would make cooked rice in a saved recipe count as dry rice. Proposed: add the raw versions as new ingredients, and keep the cooked ones, clearly labelled, so saved recipes stay the same.

## C. Small corrections

| Ingredient | kcal | Protein g | Fat g | Carbs g | Ca mg | P mg | Source |
|---|---|---|---|---|---|---|---|
| Egg (whole, boiled) | 155 | 13.0 → **12.6** | 11.0 → **10.6** | 1.1 | 50 | 198 → **172** | [173424](https://fdc.nal.usda.gov/food-details/173424/nutrients) |
| Green pepper (raw) | 20 | 1.0 → **0.9** | 0.2 | 4.6 | 10 | 26 → **20** | [170427](https://fdc.nal.usda.gov/food-details/170427/nutrients) |

- **Boiled egg** can stay as a cooked ingredient, because an egg's weight barely changes when boiled. Only the phosphorus is clearly off: the app reuses the raw egg's 198 mg.

## D. No change needed

These agree with USDA apart from rounding or small differences. In this table only, the arrows show USDA's figure for comparison; no change is proposed.

| Ingredient | kcal | Protein g | Fat g | Carbs g | Ca mg | P mg | Source |
|---|---|---|---|---|---|---|---|
| Carrot (raw) | 41 | 0.9 | 0.2 | 10.0 → **9.6** | 33 | 35 | [170393](https://fdc.nal.usda.gov/food-details/170393/nutrients) |
| Celery (raw) | 14 | 0.7 | 0.2 | 3.0 | 40 | 24 | [169988](https://fdc.nal.usda.gov/food-details/169988/nutrients) |
| Ginger (raw) | 80 | 1.8 | 0.8 | 17.8 | 16 | 34 | [169231](https://fdc.nal.usda.gov/food-details/169231/nutrients) |
| Blackberries (raw) | 43 | 1.4 | 0.5 | 9.6 | 29 | 22 | [173946](https://fdc.nal.usda.gov/food-details/173946/nutrients) |
| Raspberries (raw) | 52 | 1.2 | 0.7 | 11.9 | 25 | 29 | [167755](https://fdc.nal.usda.gov/food-details/167755/nutrients) |
| Egg (whole, raw) | 143 | 13.0 → **12.6** | 10.0 → **9.5** | 1.0 → **0.7** | 56 | 198 | [171287](https://fdc.nal.usda.gov/food-details/171287/nutrients) |
| Pumpkin seeds (ground) | 559 | 30.0 → **30.2** | 49.0 | 10.7 | 46 | 1230 → **1233** | [170556](https://fdc.nal.usda.gov/food-details/170556/nutrients) |
| Fish oil | 900 → **902** | 0.0 | 100.0 | 0.0 | 0 | 0 | [172343](https://fdc.nal.usda.gov/food-details/172343/nutrients) |
| Kefir | 41 → **43** | 3.3 → **3.8** | 1.0 | 4.5 → **4.8** | 130 | 100 → **105** | [170904](https://fdc.nal.usda.gov/food-details/170904/nutrients) |

- **Eggshell powder:** the app uses 40,000 mg calcium per 100 g. A study measured 401 mg per gram, which is 40,100 mg per 100 g ([Schaafsma and others, Poultry Science, 2000](https://doi.org/10.1093/ps/79.12.1833)). It also found very little phosphorus, so 0 is fine.
- **Kefir:** USDA's entry is one American brand. The label on the kefir you buy is a better source.
- **Small calorie gaps** in vegetables, berries and seeds (for example green pepper: 20 kcal listed, 24 calculated) are not errors. The simple calculation overcounts foods with a lot of fibre.

## E. No reliable source found

- **Ground bone meal:** the app has 20,000 mg calcium and 10,000 mg phosphorus per 100 g. Products vary, so the packet label is the right source. Use only bone meal sold for food or pets, never garden bone meal.

## Decisions for the owner

1. **Section A:** replace the eight meat, organ and fish entries with the raw values?
2. **Beef muscle and beef neck:** do you use lean, trimmed meat, or meat with its fat?
3. **Salmon:** farmed or wild?
4. **Section B:** add raw versions as new ingredients and keep the cooked ones?
5. **Section C:** correct the boiled egg and green pepper?
6. **Bone meal:** do you use it? If so, what does the label say? If not, it could be removed.
