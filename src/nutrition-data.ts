export type IngredientCategory = 'meat' | 'organ' | 'carb' | 'veg' | 'supplement' | 'other'

export interface Ingredient {
  id: string
  name: string
  category: IngredientCategory
  /**
   * Approximate calories per 100g, weighed in the state the name gives (raw or cooked).
   */
  caloriesPer100g: number
  /**
   * Grams of protein per 100g.
   */
  proteinPer100g: number
  /**
   * Grams of fat per 100g.
   */
  fatPer100g: number
  /**
   * Grams of carbohydrates per 100g.
   */
  carbPer100g: number
  /**
   * Approximate calcium content in milligrams per 100g.
   */
  calciumMgPer100g: number
  /**
   * Approximate phosphorus content in milligrams per 100g.
   */
  phosphorusMgPer100g: number
  /**
   * Where the values come from. Every ingredient needs one (docs/rules.md, rule 5).
   */
  source: string
}

export interface RecipeLine {
  id: string
  ingredientId: string
  grams: number
  /** When true, grams are computed from the recipe's phosphorus to balance Ca:P (eggshell powder only). */
  auto?: boolean
}

export const EGGSHELL_POWDER_ID = 'eggshell_powder'
export const MEAT_CATEGORIES: IngredientCategory[] = ['meat', 'organ']

export const INGREDIENTS: Ingredient[] = [
  {
    id: 'chicken_thigh',
    name: 'Chicken thigh (raw, no skin)',
    category: 'meat',
    caloriesPer100g: 121,
    proteinPer100g: 19.7,
    fatPer100g: 4.1,
    carbPer100g: 0,
    calciumMgPer100g: 7,
    phosphorusMgPer100g: 185,
    source:
      'USDA FoodData Central 173627: Chicken, broilers or fryers, dark meat, thigh, meat only, raw',
  },
  {
    id: 'chicken_thigh_cooked',
    name: 'Chicken thigh (cooked, no skin)',
    category: 'meat',
    caloriesPer100g: 179,
    proteinPer100g: 24.8,
    fatPer100g: 8.2,
    carbPer100g: 0,
    calciumMgPer100g: 9,
    phosphorusMgPer100g: 230,
    source:
      'USDA FoodData Central 172388: Chicken, broilers or fryers, thigh, meat only, cooked, roasted',
  },
  {
    id: 'chicken_breast',
    name: 'Chicken breast (raw)',
    category: 'meat',
    caloriesPer100g: 120,
    proteinPer100g: 22.5,
    fatPer100g: 2.6,
    carbPer100g: 0,
    calciumMgPer100g: 5,
    phosphorusMgPer100g: 213,
    source:
      'USDA FoodData Central 171077: Chicken, broiler or fryers, breast, skinless, boneless, meat only, raw',
  },
  {
    id: 'chicken_breast_cooked',
    name: 'Chicken breast (cooked)',
    category: 'meat',
    caloriesPer100g: 165,
    proteinPer100g: 31,
    fatPer100g: 3.6,
    carbPer100g: 0,
    calciumMgPer100g: 15,
    phosphorusMgPer100g: 228,
    source:
      'USDA FoodData Central 171477: Chicken, broilers or fryers, breast, meat only, cooked, roasted',
  },
  {
    id: 'chicken_heart',
    name: 'Chicken heart (raw)',
    category: 'organ',
    caloriesPer100g: 153,
    proteinPer100g: 15.6,
    fatPer100g: 9.3,
    carbPer100g: 0.7,
    calciumMgPer100g: 12,
    phosphorusMgPer100g: 177,
    source:
      'USDA FoodData Central 171458: Chicken, heart, all classes, raw',
  },
  {
    id: 'chicken_heart_cooked',
    name: 'Chicken heart (cooked)',
    category: 'organ',
    caloriesPer100g: 185,
    proteinPer100g: 26.4,
    fatPer100g: 7.9,
    carbPer100g: 0.1,
    calciumMgPer100g: 19,
    phosphorusMgPer100g: 199,
    source:
      'USDA FoodData Central 171059: Chicken, heart, all classes, cooked, simmered',
  },
  {
    id: 'chicken_liver',
    name: 'Chicken liver (raw)',
    category: 'organ',
    caloriesPer100g: 119,
    proteinPer100g: 16.9,
    fatPer100g: 4.8,
    carbPer100g: 0.7,
    calciumMgPer100g: 8,
    phosphorusMgPer100g: 297,
    source:
      'USDA FoodData Central 171060: Chicken, liver, all classes, raw',
  },
  {
    id: 'chicken_liver_cooked',
    name: 'Chicken liver (cooked)',
    category: 'organ',
    caloriesPer100g: 167,
    proteinPer100g: 24.5,
    fatPer100g: 6.5,
    carbPer100g: 0.9,
    calciumMgPer100g: 11,
    phosphorusMgPer100g: 405,
    source:
      'USDA FoodData Central 171061: Chicken, liver, all classes, cooked, simmered',
  },
  {
    id: 'beef_muscle',
    name: 'Beef muscle (raw, lean)',
    category: 'meat',
    caloriesPer100g: 137,
    proteinPer100g: 21.4,
    fatPer100g: 5,
    carbPer100g: 0,
    calciumMgPer100g: 9,
    phosphorusMgPer100g: 198,
    source:
      'USDA FoodData Central 171790: Beef, ground, 95% lean meat / 5% fat, raw',
  },
  {
    id: 'beef_muscle_cooked',
    name: 'Beef muscle (cooked, lean)',
    category: 'meat',
    caloriesPer100g: 193,
    proteinPer100g: 29.2,
    fatPer100g: 7.6,
    carbPer100g: 0,
    calciumMgPer100g: 9,
    phosphorusMgPer100g: 263,
    source:
      'USDA FoodData Central 174028: Beef, ground, 95% lean meat / 5% fat, crumbles, cooked, pan-browned',
  },
  {
    id: 'beef_neck',
    name: 'Beef neck (raw, trimmed)',
    category: 'meat',
    caloriesPer100g: 132,
    proteinPer100g: 22.1,
    fatPer100g: 4.2,
    carbPer100g: 0,
    calciumMgPer100g: 16,
    phosphorusMgPer100g: 203,
    source:
      'USDA FoodData Central 174051: Beef, chuck, arm pot roast, separable lean only, trimmed to 1/8" fat, all grades, raw (closest match; USDA has no neck)',
  },
  {
    id: 'beef_neck_cooked',
    name: 'Beef neck (cooked, trimmed)',
    category: 'meat',
    caloriesPer100g: 214,
    proteinPer100g: 34.7,
    fatPer100g: 7.4,
    carbPer100g: 0,
    calciumMgPer100g: 16,
    phosphorusMgPer100g: 213,
    source:
      'USDA FoodData Central 174050: Beef, chuck, arm pot roast, separable lean only, trimmed to 1/8" fat, all grades, cooked, braised (closest match; USDA has no neck)',
  },
  {
    id: 'beef_heart',
    name: 'Beef heart (raw)',
    category: 'organ',
    caloriesPer100g: 112,
    proteinPer100g: 17.7,
    fatPer100g: 3.9,
    carbPer100g: 0.1,
    calciumMgPer100g: 7,
    phosphorusMgPer100g: 212,
    source:
      'USDA FoodData Central 168625: Beef, variety meats and by-products, heart, raw',
  },
  {
    id: 'beef_heart_cooked',
    name: 'Beef heart (cooked)',
    category: 'organ',
    caloriesPer100g: 165,
    proteinPer100g: 28.5,
    fatPer100g: 4.7,
    carbPer100g: 0.2,
    calciumMgPer100g: 5,
    phosphorusMgPer100g: 254,
    source:
      'USDA FoodData Central 169448: Beef, variety meats and by-products, heart, cooked, simmered',
  },
  {
    id: 'salmon',
    name: 'Salmon, farmed (raw)',
    category: 'meat',
    caloriesPer100g: 208,
    proteinPer100g: 20.4,
    fatPer100g: 13.4,
    carbPer100g: 0,
    calciumMgPer100g: 9,
    phosphorusMgPer100g: 240,
    source:
      'USDA FoodData Central 175167: Fish, salmon, Atlantic, farmed, raw',
  },
  {
    id: 'salmon_cooked',
    name: 'Salmon, farmed (cooked)',
    category: 'meat',
    caloriesPer100g: 206,
    proteinPer100g: 22.1,
    fatPer100g: 12.4,
    carbPer100g: 0,
    calciumMgPer100g: 15,
    phosphorusMgPer100g: 252,
    source:
      'USDA FoodData Central 175168: Fish, salmon, Atlantic, farmed, cooked, dry heat',
  },
  {
    id: 'salmon_wild',
    name: 'Salmon, wild (raw)',
    category: 'meat',
    caloriesPer100g: 142,
    proteinPer100g: 19.8,
    fatPer100g: 6.3,
    carbPer100g: 0,
    calciumMgPer100g: 12,
    phosphorusMgPer100g: 200,
    source:
      'USDA FoodData Central 173686: Fish, salmon, Atlantic, wild, raw',
  },
  {
    id: 'salmon_wild_cooked',
    name: 'Salmon, wild (cooked)',
    category: 'meat',
    caloriesPer100g: 182,
    proteinPer100g: 25.4,
    fatPer100g: 8.1,
    carbPer100g: 0,
    calciumMgPer100g: 15,
    phosphorusMgPer100g: 256,
    source:
      'USDA FoodData Central 171998: Fish, salmon, Atlantic, wild, cooked, dry heat',
  },
  {
    id: 'white_rice_dry',
    name: 'White rice (dry, uncooked)',
    category: 'carb',
    caloriesPer100g: 365,
    proteinPer100g: 7.1,
    fatPer100g: 0.7,
    carbPer100g: 80,
    calciumMgPer100g: 28,
    phosphorusMgPer100g: 115,
    source:
      'USDA FoodData Central 169756: Rice, white, long-grain, regular, raw, unenriched',
  },
  {
    id: 'white_rice_cooked',
    name: 'White rice (cooked)',
    category: 'carb',
    caloriesPer100g: 130,
    proteinPer100g: 2.5,
    fatPer100g: 0.3,
    carbPer100g: 28,
    calciumMgPer100g: 10,
    phosphorusMgPer100g: 40,
    source:
      'USDA FoodData Central 169757: Rice, white, long-grain, regular, unenriched, cooked without salt (small differences)',
  },
  {
    id: 'sweet_potato_raw',
    name: 'Sweet potato (raw)',
    category: 'veg',
    caloriesPer100g: 86,
    proteinPer100g: 1.6,
    fatPer100g: 0.1,
    carbPer100g: 20.1,
    calciumMgPer100g: 30,
    phosphorusMgPer100g: 47,
    source:
      'USDA FoodData Central 168482: Sweet potato, raw, unprepared',
  },
  {
    id: 'sweet_potato_cooked',
    name: 'Sweet potato (cooked)',
    category: 'veg',
    caloriesPer100g: 90,
    proteinPer100g: 2,
    fatPer100g: 0.1,
    carbPer100g: 21,
    calciumMgPer100g: 30,
    phosphorusMgPer100g: 45,
    source:
      'USDA FoodData Central 168483: Sweet potato, cooked, baked in skin, flesh, without salt (small differences)',
  },
  {
    id: 'carrot_raw',
    name: 'Carrot (raw)',
    category: 'veg',
    caloriesPer100g: 41,
    proteinPer100g: 0.9,
    fatPer100g: 0.2,
    carbPer100g: 10,
    calciumMgPer100g: 33,
    phosphorusMgPer100g: 35,
    source:
      'USDA FoodData Central 170393: Carrots, raw (small differences)',
  },
  {
    id: 'carrot_cooked',
    name: 'Carrot (cooked)',
    category: 'veg',
    caloriesPer100g: 35,
    proteinPer100g: 0.8,
    fatPer100g: 0.2,
    carbPer100g: 8.2,
    calciumMgPer100g: 30,
    phosphorusMgPer100g: 30,
    source:
      'USDA FoodData Central 170394: Carrots, cooked, boiled, drained, without salt',
  },
  {
    id: 'peas_raw',
    name: 'Peas (raw)',
    category: 'veg',
    caloriesPer100g: 81,
    proteinPer100g: 5.4,
    fatPer100g: 0.4,
    carbPer100g: 14.4,
    calciumMgPer100g: 25,
    phosphorusMgPer100g: 108,
    source:
      'USDA FoodData Central 170419: Peas, green, raw',
  },
  {
    id: 'peas_cooked',
    name: 'Peas (cooked)',
    category: 'veg',
    caloriesPer100g: 84,
    proteinPer100g: 5.4,
    fatPer100g: 0.2,
    carbPer100g: 15.6,
    calciumMgPer100g: 25,
    phosphorusMgPer100g: 100,
    source:
      'USDA FoodData Central 170420: Peas, green, cooked, boiled, drained, without salt (small differences)',
  },
  {
    id: 'green_pepper',
    name: 'Green pepper (raw)',
    category: 'veg',
    caloriesPer100g: 20,
    proteinPer100g: 0.9,
    fatPer100g: 0.2,
    carbPer100g: 4.6,
    calciumMgPer100g: 10,
    phosphorusMgPer100g: 20,
    source:
      'USDA FoodData Central 170427: Peppers, sweet, green, raw',
  },
  {
    id: 'green_pepper_cooked',
    name: 'Green pepper (cooked)',
    category: 'veg',
    caloriesPer100g: 28,
    proteinPer100g: 0.9,
    fatPer100g: 0.2,
    carbPer100g: 6.7,
    calciumMgPer100g: 9,
    phosphorusMgPer100g: 18,
    source:
      'USDA FoodData Central 170428: Peppers, sweet, green, cooked, boiled, drained, without salt',
  },
  {
    id: 'red_pepper_raw',
    name: 'Red pepper (raw)',
    category: 'veg',
    caloriesPer100g: 26,
    proteinPer100g: 1,
    fatPer100g: 0.3,
    carbPer100g: 6,
    calciumMgPer100g: 7,
    phosphorusMgPer100g: 26,
    source:
      'USDA FoodData Central 170108: Peppers, sweet, red, raw',
  },
  {
    id: 'red_pepper_cooked',
    name: 'Red pepper (cooked)',
    category: 'veg',
    caloriesPer100g: 28,
    proteinPer100g: 0.9,
    fatPer100g: 0.2,
    carbPer100g: 6.7,
    calciumMgPer100g: 9,
    phosphorusMgPer100g: 18,
    source:
      'USDA FoodData Central 170110: Peppers, sweet, red, cooked, boiled, drained, without salt',
  },
  {
    id: 'pumpkin_raw',
    name: 'Pumpkin (raw)',
    category: 'veg',
    caloriesPer100g: 26,
    proteinPer100g: 1,
    fatPer100g: 0.1,
    carbPer100g: 6.5,
    calciumMgPer100g: 21,
    phosphorusMgPer100g: 44,
    source:
      'USDA FoodData Central 168448: Pumpkin, raw',
  },
  {
    id: 'pumpkin_cooked',
    name: 'Pumpkin (cooked)',
    category: 'veg',
    caloriesPer100g: 20,
    proteinPer100g: 0.7,
    fatPer100g: 0.1,
    carbPer100g: 4.9,
    calciumMgPer100g: 15,
    phosphorusMgPer100g: 30,
    source:
      'USDA FoodData Central 168449: Pumpkin, cooked, boiled, drained, without salt',
  },
  {
    id: 'butternut_raw',
    name: 'Butternut squash (raw)',
    category: 'veg',
    caloriesPer100g: 45,
    proteinPer100g: 1,
    fatPer100g: 0.1,
    carbPer100g: 11.7,
    calciumMgPer100g: 48,
    phosphorusMgPer100g: 33,
    source:
      'USDA FoodData Central 169295: Squash, winter, butternut, raw',
  },
  {
    id: 'butternut_cooked',
    name: 'Butternut squash (cooked)',
    category: 'veg',
    caloriesPer100g: 40,
    proteinPer100g: 0.9,
    fatPer100g: 0.1,
    carbPer100g: 10.5,
    calciumMgPer100g: 41,
    phosphorusMgPer100g: 27,
    source:
      'USDA FoodData Central 169296: Squash, winter, butternut, cooked, baked, without salt',
  },
  {
    id: 'pumpkin_butternut',
    name: 'Pumpkin / butternut squash (cooked, old mixed entry)',
    category: 'veg',
    caloriesPer100g: 40,
    proteinPer100g: 0.9,
    fatPer100g: 0.1,
    carbPer100g: 10.5,
    calciumMgPer100g: 21,
    phosphorusMgPer100g: 44,
    source:
      'Mix of two USDA entries: cooked butternut (169296) and raw pumpkin (168448). Kept for older saved recipes.',
  },
  {
    id: 'celery_raw',
    name: 'Celery (raw)',
    category: 'veg',
    caloriesPer100g: 14,
    proteinPer100g: 0.7,
    fatPer100g: 0.2,
    carbPer100g: 3,
    calciumMgPer100g: 40,
    phosphorusMgPer100g: 24,
    source:
      'USDA FoodData Central 169988: Celery, raw (small differences)',
  },
  {
    id: 'celery_cooked',
    name: 'Celery (cooked)',
    category: 'veg',
    caloriesPer100g: 18,
    proteinPer100g: 0.8,
    fatPer100g: 0.2,
    carbPer100g: 4,
    calciumMgPer100g: 42,
    phosphorusMgPer100g: 25,
    source:
      'USDA FoodData Central 169989: Celery, cooked, boiled, drained, without salt',
  },
  {
    id: 'ginger_raw',
    name: 'Ginger (raw)',
    category: 'veg',
    caloriesPer100g: 80,
    proteinPer100g: 1.8,
    fatPer100g: 0.8,
    carbPer100g: 17.8,
    calciumMgPer100g: 16,
    phosphorusMgPer100g: 34,
    source:
      'USDA FoodData Central 169231: Ginger root, raw (small differences)',
  },
  {
    id: 'blackberries',
    name: 'Blackberries (raw)',
    category: 'veg',
    caloriesPer100g: 43,
    proteinPer100g: 1.4,
    fatPer100g: 0.5,
    carbPer100g: 9.6,
    calciumMgPer100g: 29,
    phosphorusMgPer100g: 22,
    source:
      'USDA FoodData Central 173946: Blackberries, raw (small differences)',
  },
  {
    id: 'raspberries',
    name: 'Raspberries (raw)',
    category: 'veg',
    caloriesPer100g: 52,
    proteinPer100g: 1.2,
    fatPer100g: 0.7,
    carbPer100g: 11.9,
    calciumMgPer100g: 25,
    phosphorusMgPer100g: 29,
    source:
      'USDA FoodData Central 167755: Raspberries, raw (small differences)',
  },
  {
    id: 'egg_whole',
    name: 'Egg (whole, raw)',
    category: 'other',
    caloriesPer100g: 143,
    proteinPer100g: 13,
    fatPer100g: 10,
    carbPer100g: 1,
    calciumMgPer100g: 56,
    phosphorusMgPer100g: 198,
    source:
      'USDA FoodData Central 171287: Egg, whole, raw, fresh (small differences)',
  },
  {
    id: 'egg_boiled',
    name: 'Egg (whole, boiled)',
    category: 'other',
    caloriesPer100g: 155,
    proteinPer100g: 12.6,
    fatPer100g: 10.6,
    carbPer100g: 1.1,
    calciumMgPer100g: 50,
    phosphorusMgPer100g: 172,
    source:
      'USDA FoodData Central 173424: Egg, whole, cooked, hard-boiled',
  },
  {
    id: 'kefir',
    name: 'Kefir',
    category: 'other',
    caloriesPer100g: 41,
    proteinPer100g: 3.3,
    fatPer100g: 1,
    carbPer100g: 4.5,
    calciumMgPer100g: 130,
    phosphorusMgPer100g: 100,
    source:
      'USDA FoodData Central 170904: Kefir, lowfat, plain, LIFEWAY (small differences)',
  },
  {
    id: 'yogurt',
    name: 'Yogurt (plain, whole milk)',
    category: 'other',
    caloriesPer100g: 61,
    proteinPer100g: 3.5,
    fatPer100g: 3.3,
    carbPer100g: 4.7,
    calciumMgPer100g: 121,
    phosphorusMgPer100g: 95,
    source: 'USDA FoodData Central 171284: Yogurt, plain, whole milk',
  },
  {
    id: 'pumpkin_seeds_ground',
    name: 'Pumpkin seeds (ground, raw)',
    category: 'supplement',
    caloriesPer100g: 559,
    proteinPer100g: 30,
    fatPer100g: 49,
    carbPer100g: 10.7,
    calciumMgPer100g: 46,
    phosphorusMgPer100g: 1230,
    source:
      'USDA FoodData Central 170556: Seeds, pumpkin and squash seed kernels, dried (small differences)',
  },
  {
    id: 'pumpkin_seeds_roasted',
    name: 'Pumpkin seeds (ground, roasted)',
    category: 'supplement',
    caloriesPer100g: 574,
    proteinPer100g: 29.8,
    fatPer100g: 49.1,
    carbPer100g: 14.7,
    calciumMgPer100g: 52,
    phosphorusMgPer100g: 1174,
    source:
      'USDA FoodData Central 170557: Seeds, pumpkin and squash seed kernels, roasted, without salt',
  },
  {
    id: 'fish_oil',
    name: 'Fish oil',
    category: 'supplement',
    caloriesPer100g: 900,
    proteinPer100g: 0,
    fatPer100g: 100,
    carbPer100g: 0,
    calciumMgPer100g: 0,
    phosphorusMgPer100g: 0,
    source:
      'USDA FoodData Central 172343: Fish oil, salmon (small differences)',
  },
  {
    id: EGGSHELL_POWDER_ID,
    name: 'Eggshell powder',
    category: 'supplement',
    caloriesPer100g: 0,
    proteinPer100g: 0,
    fatPer100g: 0,
    carbPer100g: 0,
    calciumMgPer100g: 40000,
    phosphorusMgPer100g: 0,
    source:
      'Schaafsma and others, Poultry Science, 2000 (doi.org/10.1093/ps/79.12.1833): 401 mg calcium per gram, rounded',
  },
]

export const INGREDIENTS_BY_ID: Record<string, Ingredient> = INGREDIENTS.reduce(
  (acc, ingredient) => {
    acc[ingredient.id] = ingredient
    return acc
  },
  {} as Record<string, Ingredient>,
)

