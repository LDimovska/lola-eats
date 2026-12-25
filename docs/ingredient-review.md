# Lola Eats: Ingredient Review

_Last updated: 2026-12-25. The owner decided on 2026-12-25; the values below are in the app on `dev`._

## What was wrong

Weights are entered **before cooking**, but chicken breast "(raw)", beef neck and salmon held values that match **cooked** meat. Cooked meat has lost water, so each gram holds more. The app showed too many calories and too much protein: 200 g of raw chicken breast gave 330 kcal instead of 240.

## What the owner decided

| Topic | Decision |
|---|---|
| Meat, organs and fish | Raw and cooked versions of each |
| Plants | Raw and cooked versions of each |
| Beef muscle and neck | Lean, trimmed meat |
| Salmon | Both farmed and wild |
| Boiled egg, green pepper | Corrected (mainly phosphorus) |
| Yogurt | Added beside kefir |
| Bone meal | Not used, so removed |

## How raw and cooked work

- Choose the version that matches the food **when it was weighed**. Meat weighed raw and then cooked counts as raw.
- Saved recipes keep working. Meat, organ and fish entries that already existed now hold raw values, so older recipes show fewer calories. Existing cooked rice, sweet potato and peas are unchanged.
- "Cooked" follows one USDA cooking method per food: roasted chicken thigh and breast, simmered organs, braised beef neck, pan-browned lean mince for beef muscle, dry heat for salmon, boiled and drained vegetables, and baked butternut and sweet potato. Boiled and drained food has lost some phosphorus into the water.

## Values in the app

Per 100 g. Source numbers link to [USDA FoodData Central](https://fdc.nal.usda.gov/) (SR Legacy, 2018, public domain). "≈" marks a value that was already in the app and is close to USDA, but not identical.

| Ingredient | kcal | Protein g | Fat g | Carbs g | Ca mg | P mg | Source |
|---|---|---|---|---|---|---|---|
| Chicken thigh (raw, no skin) | 121 | 19.7 | 4.1 | 0 | 7 | 185 | [173627](https://fdc.nal.usda.gov/food-details/173627/nutrients) |
| Chicken thigh (cooked, no skin) | 179 | 24.8 | 8.2 | 0 | 9 | 230 | [172388](https://fdc.nal.usda.gov/food-details/172388/nutrients) |
| Chicken breast (raw) | 120 | 22.5 | 2.6 | 0 | 5 | 213 | [171077](https://fdc.nal.usda.gov/food-details/171077/nutrients) |
| Chicken breast (cooked) | 165 | 31 | 3.6 | 0 | 15 | 228 | [171477](https://fdc.nal.usda.gov/food-details/171477/nutrients) |
| Chicken heart (raw) | 153 | 15.6 | 9.3 | 0.7 | 12 | 177 | [171458](https://fdc.nal.usda.gov/food-details/171458/nutrients) |
| Chicken heart (cooked) | 185 | 26.4 | 7.9 | 0.1 | 19 | 199 | [171059](https://fdc.nal.usda.gov/food-details/171059/nutrients) |
| Chicken liver (raw) | 119 | 16.9 | 4.8 | 0.7 | 8 | 297 | [171060](https://fdc.nal.usda.gov/food-details/171060/nutrients) |
| Chicken liver (cooked) | 167 | 24.5 | 6.5 | 0.9 | 11 | 405 | [171061](https://fdc.nal.usda.gov/food-details/171061/nutrients) |
| Beef muscle (raw, lean) | 137 | 21.4 | 5 | 0 | 9 | 198 | [171790](https://fdc.nal.usda.gov/food-details/171790/nutrients) |
| Beef muscle (cooked, lean) | 193 | 29.2 | 7.6 | 0 | 9 | 263 | [174028](https://fdc.nal.usda.gov/food-details/174028/nutrients) |
| Beef neck (raw, trimmed) | 132 | 22.1 | 4.2 | 0 | 16 | 203 | [174051](https://fdc.nal.usda.gov/food-details/174051/nutrients) |
| Beef neck (cooked, trimmed) | 214 | 34.7 | 7.4 | 0 | 16 | 213 | [174050](https://fdc.nal.usda.gov/food-details/174050/nutrients) |
| Beef heart (raw) | 112 | 17.7 | 3.9 | 0.1 | 7 | 212 | [168625](https://fdc.nal.usda.gov/food-details/168625/nutrients) |
| Beef heart (cooked) | 165 | 28.5 | 4.7 | 0.2 | 5 | 254 | [169448](https://fdc.nal.usda.gov/food-details/169448/nutrients) |
| Salmon, farmed (raw) | 208 | 20.4 | 13.4 | 0 | 9 | 240 | [175167](https://fdc.nal.usda.gov/food-details/175167/nutrients) |
| Salmon, farmed (cooked) | 206 | 22.1 | 12.4 | 0 | 15 | 252 | [175168](https://fdc.nal.usda.gov/food-details/175168/nutrients) |
| Salmon, wild (raw) | 142 | 19.8 | 6.3 | 0 | 12 | 200 | [173686](https://fdc.nal.usda.gov/food-details/173686/nutrients) |
| Salmon, wild (cooked) | 182 | 25.4 | 8.1 | 0 | 15 | 256 | [171998](https://fdc.nal.usda.gov/food-details/171998/nutrients) |
| White rice (dry, uncooked) | 365 | 7.1 | 0.7 | 80 | 28 | 115 | [169756](https://fdc.nal.usda.gov/food-details/169756/nutrients) |
| White rice (cooked) | 130 | 2.5 | 0.3 | 28 | 10 | 40 | [169757](https://fdc.nal.usda.gov/food-details/169757/nutrients) ≈ |
| Sweet potato (raw) | 86 | 1.6 | 0.1 | 20.1 | 30 | 47 | [168482](https://fdc.nal.usda.gov/food-details/168482/nutrients) |
| Sweet potato (cooked) | 90 | 2 | 0.1 | 21 | 30 | 45 | [168483](https://fdc.nal.usda.gov/food-details/168483/nutrients) ≈ |
| Carrot (raw) | 41 | 0.9 | 0.2 | 10 | 33 | 35 | [170393](https://fdc.nal.usda.gov/food-details/170393/nutrients) ≈ |
| Carrot (cooked) | 35 | 0.8 | 0.2 | 8.2 | 30 | 30 | [170394](https://fdc.nal.usda.gov/food-details/170394/nutrients) |
| Peas (raw) | 81 | 5.4 | 0.4 | 14.4 | 25 | 108 | [170419](https://fdc.nal.usda.gov/food-details/170419/nutrients) |
| Peas (cooked) | 84 | 5.4 | 0.2 | 15.6 | 25 | 100 | [170420](https://fdc.nal.usda.gov/food-details/170420/nutrients) ≈ |
| Green pepper (raw) | 20 | 0.9 | 0.2 | 4.6 | 10 | 20 | [170427](https://fdc.nal.usda.gov/food-details/170427/nutrients) |
| Green pepper (cooked) | 28 | 0.9 | 0.2 | 6.7 | 9 | 18 | [170428](https://fdc.nal.usda.gov/food-details/170428/nutrients) |
| Red pepper (raw) | 26 | 1 | 0.3 | 6 | 7 | 26 | [170108](https://fdc.nal.usda.gov/food-details/170108/nutrients) |
| Red pepper (cooked) | 28 | 0.9 | 0.2 | 6.7 | 9 | 18 | [170110](https://fdc.nal.usda.gov/food-details/170110/nutrients) |
| Pumpkin (raw) | 26 | 1 | 0.1 | 6.5 | 21 | 44 | [168448](https://fdc.nal.usda.gov/food-details/168448/nutrients) |
| Pumpkin (cooked) | 20 | 0.7 | 0.1 | 4.9 | 15 | 30 | [168449](https://fdc.nal.usda.gov/food-details/168449/nutrients) |
| Butternut squash (raw) | 45 | 1 | 0.1 | 11.7 | 48 | 33 | [169295](https://fdc.nal.usda.gov/food-details/169295/nutrients) |
| Butternut squash (cooked) | 40 | 0.9 | 0.1 | 10.5 | 41 | 27 | [169296](https://fdc.nal.usda.gov/food-details/169296/nutrients) |
| Pumpkin / butternut squash (cooked, old mixed entry) | 40 | 0.9 | 0.1 | 10.5 | 21 | 44 | Mix of [169296](https://fdc.nal.usda.gov/food-details/169296/nutrients) and [168448](https://fdc.nal.usda.gov/food-details/168448/nutrients) |
| Celery (raw) | 14 | 0.7 | 0.2 | 3 | 40 | 24 | [169988](https://fdc.nal.usda.gov/food-details/169988/nutrients) ≈ |
| Celery (cooked) | 18 | 0.8 | 0.2 | 4 | 42 | 25 | [169989](https://fdc.nal.usda.gov/food-details/169989/nutrients) |
| Ginger (raw) | 80 | 1.8 | 0.8 | 17.8 | 16 | 34 | [169231](https://fdc.nal.usda.gov/food-details/169231/nutrients) ≈ |
| Blackberries (raw) | 43 | 1.4 | 0.5 | 9.6 | 29 | 22 | [173946](https://fdc.nal.usda.gov/food-details/173946/nutrients) ≈ |
| Raspberries (raw) | 52 | 1.2 | 0.7 | 11.9 | 25 | 29 | [167755](https://fdc.nal.usda.gov/food-details/167755/nutrients) ≈ |
| Egg (whole, raw) | 143 | 13 | 10 | 1 | 56 | 198 | [171287](https://fdc.nal.usda.gov/food-details/171287/nutrients) ≈ |
| Egg (whole, boiled) | 155 | 12.6 | 10.6 | 1.1 | 50 | 172 | [173424](https://fdc.nal.usda.gov/food-details/173424/nutrients) |
| Kefir | 41 | 3.3 | 1 | 4.5 | 130 | 100 | [170904](https://fdc.nal.usda.gov/food-details/170904/nutrients) ≈ |
| Yogurt (plain, whole milk) | 61 | 3.5 | 3.3 | 4.7 | 121 | 95 | [171284](https://fdc.nal.usda.gov/food-details/171284/nutrients) |
| Pumpkin seeds (ground, raw) | 559 | 30 | 49 | 10.7 | 46 | 1230 | [170556](https://fdc.nal.usda.gov/food-details/170556/nutrients) ≈ |
| Pumpkin seeds (ground, roasted) | 574 | 29.8 | 49.1 | 14.7 | 52 | 1174 | [170557](https://fdc.nal.usda.gov/food-details/170557/nutrients) |
| Fish oil | 900 | 0 | 100 | 0 | 0 | 0 | [172343](https://fdc.nal.usda.gov/food-details/172343/nutrients) ≈ |
| Eggshell powder | 0 | 0 | 0 | 0 | 40000 | 0 | [Schaafsma 2000](https://doi.org/10.1093/ps/79.12.1833) |

## Limits

- USDA describes American foods. European products can differ, so a packet label or a national food table is better where we have one. For kefir and yogurt, use the label.
- **Beef neck:** USDA has no neck. The values are lean chuck arm, trimmed.
- **Beef muscle:** the values are minced beef with 5% fat.
- **No cooked version:** USDA has none for ginger, blackberries or raspberries.
- **Old pumpkin / butternut entry:** mixes two foods. It stays only so older saved recipes don't change; use the separate entries.
- **Eggshell powder:** the study measured 401 mg calcium per gram and very little phosphorus.
- **Vegetable calories** can be lower than protein, fat and carbohydrate suggest, because fibre gives less energy.

## Still open

- **Cooked sweet potato and peas** differ a little from USDA. Sweet potato: calcium 30 against 38, phosphorus 45 against 54. Peas: phosphorus 100 against 117. The owner decides whether to align them.
