import { describe, expect, it } from 'vitest'
import type { Ingredient, RecipeLine } from './nutrition-data'
import { EGGSHELL_POWDER_ID, INGREDIENTS, INGREDIENTS_BY_ID, MEAT_CATEGORIES } from './nutrition-data'
import type { ActivityLevel, DogProfile, NutritionTotals } from './nutrition-utils'
import {
  DISCLAIMER,
  computeNutrition,
  estimateDailyEnergyRequirement,
  evaluateGuidelines,
  getEffectiveRecipeLines,
} from './nutrition-utils'

const ADULT_MONTHS = 36
const PUPPY_MONTHS = 8
const YOUNG_PUPPY_MONTHS = 3

function line(ingredientId: string, grams: number): RecipeLine {
  return { id: `${ingredientId}-line`, ingredientId, grams }
}

const autoEggshell: RecipeLine = { ...line(EGGSHELL_POWDER_ID, 0), auto: true }

function eggshellGrams(lines: RecipeLine[], ageMonths: number): number | undefined {
  return getEffectiveRecipeLines(lines, ageMonths).find(
    (l) => l.ingredientId === EGGSHELL_POWDER_ID,
  )?.grams
}

function balancedRatio(lines: RecipeLine[], ageMonths: number): number | null {
  return computeNutrition(getEffectiveRecipeLines(lines, ageMonths)).calciumToPhosphorusRatio
}

function totalsWith(overrides: Partial<NutritionTotals>): NutritionTotals {
  return {
    ...computeNutrition([line('chicken_thigh', 100)]),
    proteinPctCalories: 35,
    fatPctCalories: 35,
    carbPctCalories: 30,
    calciumMg: 1200,
    phosphorusMg: 1000,
    calciumToPhosphorusRatio: 1.2,
    ...overrides,
  }
}

const ADULT_DOG: DogProfile = {
  breed: 'Miniature Poodle',
  weightKg: 6,
  ageMonths: ADULT_MONTHS,
  sex: 'female',
  neuterStatus: 'neutered',
  activityLevel: 'normal',
}

function titles(totals: NutritionTotals): string[] {
  return evaluateGuidelines(totals).map((r) => r.title)
}

const LOW = 'Low calcium relative to phosphorus'
const IN_RANGE = 'Calcium to phosphorus ratio is in range'
const A_LITTLE_HIGH = 'Calcium is a little high'
const HIGH = 'High calcium relative to phosphorus'

function calciumResult(ratio: number, ageMonths?: number) {
  const context = ageMonths == null ? undefined : { profile: { ...ADULT_DOG, ageMonths } }
  const found = evaluateGuidelines(totalsWith({ calciumToPhosphorusRatio: ratio }), context).filter(
    (r) => [LOW, IN_RANGE, A_LITTLE_HIGH, HIGH].includes(r.title),
  )
  expect(found).toHaveLength(1)
  return found[0]
}

describe('ingredient list', () => {
  it('has a unique id for every ingredient', () => {
    expect(new Set(INGREDIENTS.map((i) => i.id)).size).toBe(INGREDIENTS.length)
    expect(Object.keys(INGREDIENTS_BY_ID)).toHaveLength(INGREDIENTS.length)
  })

  it('has no negative or missing numbers', () => {
    for (const ingredient of INGREDIENTS) {
      for (const value of Object.values(ingredient)) {
        if (typeof value !== 'number') continue
        expect(value, ingredient.name).toBeGreaterThanOrEqual(0)
      }
    }
  })

  it('has a source for every ingredient', () => {
    for (const ingredient of INGREDIENTS) {
      expect(ingredient.source.trim(), ingredient.name).not.toBe('')
    }
  })

  // Fibre makes the simple calculation too high for plants, so only meat and organs are checked.
  // This would have caught the old beef muscle entry: 250 kcal listed, 158 calculated.
  it('lists calories that fit the protein, fat and carbohydrate in meat and organs', () => {
    for (const i of INGREDIENTS.filter((i) => MEAT_CATEGORIES.includes(i.category))) {
      const calculated = i.proteinPer100g * 4 + i.fatPer100g * 9 + i.carbPer100g * 4
      expect(Math.abs(i.caloriesPer100g / calculated - 1), i.name).toBeLessThan(0.1)
    }
  })

  // Per 100 g: kcal, protein, fat, carbohydrate, calcium mg, phosphorus mg (docs/ingredient-review.md).
  it.each([
    ['chicken_breast', 120, 22.5, 2.6, 0, 5, 213],
    ['chicken_breast_cooked', 165, 31, 3.6, 0, 15, 228],
    ['beef_neck', 132, 22.1, 4.2, 0, 16, 203],
    ['salmon', 208, 20.4, 13.4, 0, 9, 240],
    ['salmon_wild', 142, 19.8, 6.3, 0, 12, 200],
    ['white_rice_dry', 365, 7.1, 0.7, 80, 28, 115],
    ['red_pepper_raw', 26, 1, 0.3, 6, 7, 26],
    ['yogurt', 61, 3.5, 3.3, 4.7, 121, 95],
    ['egg_boiled', 155, 12.6, 10.6, 1.1, 50, 172],
  ])('has the values in the ingredient review for %s', (id, ...values) => {
    const i = INGREDIENTS_BY_ID[id]
    expect([
      i.caloriesPer100g,
      i.proteinPer100g,
      i.fatPer100g,
      i.carbPer100g,
      i.calciumMgPer100g,
      i.phosphorusMgPer100g,
    ]).toEqual(values)
  })

  it.each([
    'chicken_thigh',
    'chicken_breast',
    'chicken_heart',
    'chicken_liver',
    'beef_muscle',
    'beef_neck',
    'beef_heart',
    'salmon',
    'salmon_wild',
  ])('has more protein per gram in cooked than raw %s, because cooking removes water', (id) => {
    expect(INGREDIENTS_BY_ID[`${id}_cooked`].proteinPer100g).toBeGreaterThan(
      INGREDIENTS_BY_ID[id].proteinPer100g,
    )
  })
})

describe('computeNutrition', () => {
  // Simple made-up values, so these tests don't depend on real ingredient data.
  const testIngredient = (id: string, values: Partial<Ingredient>): Ingredient => ({
    id,
    name: id,
    category: 'other',
    caloriesPer100g: 0,
    proteinPer100g: 0,
    fatPer100g: 0,
    carbPer100g: 0,
    calciumMgPer100g: 0,
    phosphorusMgPer100g: 0,
    source: 'made up for this test',
    ...values,
  })
  const ingredients = [
    testIngredient('a', {
      caloriesPer100g: 170,
      proteinPer100g: 10,
      fatPer100g: 10,
      carbPer100g: 10,
      calciumMgPer100g: 100,
      phosphorusMgPer100g: 200,
    }),
    testIngredient('plant', { phosphorusMgPer100g: 100 }),
  ]

  it('returns zeros and no ratio for an empty recipe', () => {
    const totals = computeNutrition([])
    expect(totals.totalGrams).toBe(0)
    expect(totals.totalCalories).toBe(0)
    expect(totals.calciumToPhosphorusRatio).toBeNull()
  })

  it('scales values per 100 g by the grams used', () => {
    const totals = computeNutrition([line('a', 250)], ingredients)
    expect(totals.totalGrams).toBe(250)
    expect(totals.totalCalories).toBeCloseTo(425)
    expect(totals.proteinGrams).toBeCloseTo(25)
    expect(totals.fatGrams).toBeCloseTo(25)
    expect(totals.carbGrams).toBeCloseTo(25)
    expect(totals.calciumMg).toBeCloseTo(250)
    expect(totals.phosphorusMg).toBeCloseTo(500)
  })

  it('counts phosphorus from every ingredient in Ca:P', () => {
    const totals = computeNutrition([line('a', 100), line('plant', 100)], ingredients)
    expect(totals.phosphorusMg).toBeCloseTo(300)
    expect(totals.calciumToPhosphorusRatio).toBeCloseTo(100 / 300)
  })

  it('gives the share of calories from protein, fat and carbohydrate', () => {
    const totals = computeNutrition([line('a', 100)], ingredients)
    expect(totals.proteinPctCalories).toBeCloseTo((40 / 170) * 100)
    expect(totals.fatPctCalories).toBeCloseTo((90 / 170) * 100)
    expect(totals.carbPctCalories).toBeCloseTo((40 / 170) * 100)
  })

  it('ignores unknown ingredients and amounts of zero or less', () => {
    const totals = computeNutrition(
      [line('a', 100), line('a', 0), line('a', -50), line('unknown', 100)],
      ingredients,
    )
    expect(totals.totalGrams).toBe(100)
  })

  it('has no Ca:P ratio when there is no phosphorus', () => {
    expect(
      computeNutrition([line(EGGSHELL_POWDER_ID, 1)]).calciumToPhosphorusRatio,
    ).toBeNull()
  })
})

describe('getEffectiveRecipeLines (automatic eggshell)', () => {
  it('leaves a recipe without automatic eggshell alone', () => {
    const lines = [line('chicken_thigh', 100), line(EGGSHELL_POWDER_ID, 3)]
    expect(getEffectiveRecipeLines(lines, ADULT_MONTHS)).toBe(lines)
  })

  it('does not change the lines it was given', () => {
    const lines = [line('chicken_thigh', 1000), autoEggshell]
    getEffectiveRecipeLines(lines, ADULT_MONTHS)
    expect(lines[1].grams).toBe(0)
  })

  it('rounds eggshell to 0.1 g', () => {
    const grams = eggshellGrams([line('chicken_thigh', 1000), autoEggshell], ADULT_MONTHS) ?? 0
    expect(grams).toBeGreaterThan(0)
    expect(grams * 10).toBeCloseTo(Math.round(grams * 10))
  })

  it('adds more eggshell for a puppy than for an adult', () => {
    const lines = [line('chicken_thigh', 1000), autoEggshell]
    expect(eggshellGrams(lines, PUPPY_MONTHS)).toBeGreaterThan(
      eggshellGrams(lines, ADULT_MONTHS) ?? 0,
    )
  })

  it('adds none when the recipe already has enough calcium', () => {
    // Kefir has more calcium than phosphorus, well above the 1.1:1 adult target.
    expect(eggshellGrams([line('kefir', 100), autoEggshell], ADULT_MONTHS)).toBe(0)
  })

  it('counts phosphorus from plants too', () => {
    const meatOnly = [line('chicken_thigh', 1000), autoEggshell]
    const withPlant = [...meatOnly, line('pumpkin_seeds_ground', 100)]
    expect(eggshellGrams(withPlant, ADULT_MONTHS)).toBeGreaterThan(
      eggshellGrams(meatOnly, ADULT_MONTHS) ?? 0,
    )
  })

  // Meat, organ, grain, vegetable and seeds, so every kind of phosphorus is included.
  const mixedRecipe = [
    line('chicken_thigh', 500),
    line('chicken_liver', 100),
    line('white_rice_cooked', 200),
    line('carrot_raw', 100),
    line('pumpkin_seeds_ground', 50),
    autoEggshell,
  ]

  it.each([
    ['1.4:1 at 1 month', 1, 1.4],
    ['1.4:1 at 11 months', 11, 1.4],
    ['1.1:1 at 12 months', 12, 1.1],
    ['1.1:1 at 3 years', 36, 1.1],
    ['the adult 1.1:1 when the age is missing', 0, 1.1],
  ])('aims for %s', (_name, ageMonths, target) => {
    const ratio = balancedRatio(mixedRecipe, ageMonths) ?? 0
    expect(Math.abs(ratio - target)).toBeLessThan(0.02)
  })
})

describe('estimateDailyEnergyRequirement', () => {
  const dog = (weightKg: number, activityLevel: ActivityLevel = 'normal'): DogProfile => ({
    ...ADULT_DOG,
    weightKg,
    activityLevel,
  })

  // 16 kg is used because 16^0.75 is exactly 8.
  it.each([
    ['inactive', 760],
    ['normal', 900],
    ['active', 1040],
  ] as const)('estimates kcal for a 16 kg %s dog', (activity, kcal) => {
    const energy = estimateDailyEnergyRequirement(dog(16, activity))
    expect(energy.estKcalPerDay).toBeCloseTo(kcal)
    expect(energy.rangeLowKcalPerDay).toBeCloseTo(760)
    expect(energy.rangeHighKcalPerDay).toBeCloseTo(1040)
  })

  it('keeps the weight between 1 and 60 kg', () => {
    expect(estimateDailyEnergyRequirement(dog(0.2))).toEqual(estimateDailyEnergyRequirement(dog(1)))
    expect(estimateDailyEnergyRequirement(dog(90))).toEqual(estimateDailyEnergyRequirement(dog(60)))
  })

  // FEDIAF (September 2025), Table VII-8b. 16^0.75 is 8, 1^0.75 is 1.
  const puppy = (weightKg: number, expectedAdultWeightKg?: number, ageMonths = 6): DogProfile => ({
    ...dog(weightKg),
    ageMonths,
    expectedAdultWeightKg,
  })

  it.each([
    ['half grown', 16, 32, 186.6 * 8],
    ['a quarter grown', 1, 4, 220.35],
    ['fully grown', 16, 16, 119.1 * 8],
    ['above the expected adult weight', 16, 10, 119.1 * 8],
  ])("uses FEDIAF's formula for a puppy that is %s", (_name, weight, adultWeight, kcal) => {
    expect(estimateDailyEnergyRequirement(puppy(weight, adultWeight)).estKcalPerDay).toBeCloseTo(kcal)
  })

  it('gives about 425 kcal for a 3 kg puppy that will weigh 6 kg, as in the nutrition rules', () => {
    expect(Math.round(estimateDailyEnergyRequirement(puppy(3, 6)).estKcalPerDay ?? 0)).toBe(425)
  })

  it('uses the puppy formula from 2 to 11 months only', () => {
    expect(estimateDailyEnergyRequirement(puppy(3, 6, 1)).estKcalPerDay).toBeNull()
    expect(estimateDailyEnergyRequirement(puppy(3, 6, 2)).estKcalPerDay).toBeCloseTo(425.36, 1)
    expect(estimateDailyEnergyRequirement(puppy(3, 6, 11)).estKcalPerDay).toBeCloseTo(425.36, 1)
    expect(estimateDailyEnergyRequirement(puppy(3, 6, 12))).toEqual(
      estimateDailyEnergyRequirement(dog(3)),
    )
  })

  it.each([undefined, 0, NaN])('gives no puppy estimate when adult weight is %s', (adultWeight) => {
    expect(estimateDailyEnergyRequirement(puppy(3, adultWeight)).estKcalPerDay).toBeNull()
  })

  it('gives no estimate when the weight is not a number', () => {
    expect(estimateDailyEnergyRequirement(dog(NaN)).estKcalPerDay).toBeNull()
  })
})

describe('evaluateGuidelines', () => {
  it('only asks for ingredients when the recipe is empty', () => {
    expect(titles(computeNutrition([]))).toEqual(['No recipe yet'])
  })

  it('always ends with the disclaimer', () => {
    expect(evaluateGuidelines(totalsWith({})).at(-1)).toMatchObject({
      title: 'Important note',
      message: DISCLAIMER,
    })
  })

  it('says in the disclaimer what docs/rules.md requires', () => {
    expect(DISCLAIMER).toContain('research and AI')
    expect(DISCLAIMER).toContain('not from a certified veterinary nutritionist')
    expect(DISCLAIMER).toContain('can contain mistakes')
  })

  it.each([
    ['Low protein', { proteinPctCalories: 19 }],
    ['Very high protein', { proteinPctCalories: 51 }],
    ['Very low fat', { fatPctCalories: 9 }],
    ['Very high fat', { fatPctCalories: 61 }],
  ])('warns: %s', (title, overrides) => {
    expect(titles(totalsWith({}))).not.toContain(title)
    expect(evaluateGuidelines(totalsWith(overrides))).toContainEqual(
      expect.objectContaining({ type: 'warning', title }),
    )
  })

  it.each([
    // Up to 3 months: warn above 1.6:1
    [YOUNG_PUPPY_MONTHS, 0.99, 'warning', LOW],
    [YOUNG_PUPPY_MONTHS, 1, 'ok', IN_RANGE],
    [YOUNG_PUPPY_MONTHS, 1.6, 'ok', IN_RANGE],
    [YOUNG_PUPPY_MONTHS, 1.61, 'warning', HIGH],
    // From 4 months to under a year: warn above 1.8:1
    [4, 0.99, 'warning', LOW],
    [4, 1.61, 'ok', IN_RANGE],
    [11, 1.8, 'ok', IN_RANGE],
    [11, 1.81, 'warning', HIGH],
    // Adults: note above 1.2:1, warn above 2:1
    [12, 0.99, 'warning', LOW],
    [12, 1.2, 'ok', IN_RANGE],
    [12, 1.21, 'info', A_LITTLE_HIGH],
    [ADULT_MONTHS, 2, 'info', A_LITTLE_HIGH],
    [ADULT_MONTHS, 2.01, 'warning', HIGH],
  ])('at %i months, Ca:P %f gives "%s: %s"', (ageMonths, ratio, type, title) => {
    expect(calciumResult(ratio, ageMonths)).toMatchObject({ type, title })
  })

  it('uses the adult Ca:P limits when there is no dog profile', () => {
    expect(calciumResult(1.5)).toMatchObject({ type: 'info', title: A_LITTLE_HIGH })
  })

  it('judges the same rounded Ca:P the summary shows', () => {
    expect(calciumResult(1.204, ADULT_MONTHS).type).toBe('ok')
    expect(calciumResult(1.206, ADULT_MONTHS).type).toBe('info')
  })

  it('compares the recipe with the daily energy estimate', () => {
    const results = evaluateGuidelines(totalsWith({ totalCalories: 450 }), {
      energy: { estKcalPerDay: 900, rangeLowKcalPerDay: 760, rangeHighKcalPerDay: 1040 },
    })
    const energy = results.find((r) => r.title === 'Energy compared with estimated daily needs')
    expect(energy?.message).toContain('50%')
  })

  it.each([
    [PUPPY_MONTHS, "poodle puppy of about 6.0 kg. This estimate is based on FEDIAF's formula"],
    [ADULT_MONTHS, 'poodle of about 6.0 kg with a normal activity level. This estimate is based on WSAVA'],
  ])('says which energy estimate it used at %i months', (ageMonths, text) => {
    const results = evaluateGuidelines(totalsWith({}), {
      profile: { ...ADULT_DOG, ageMonths },
      energy: { estKcalPerDay: 900, rangeLowKcalPerDay: null, rangeHighKcalPerDay: null },
    })
    const energy = results.find((r) => r.title === 'Energy compared with estimated daily needs')
    expect(energy?.message).toContain(text)
  })

  it.each([YOUNG_PUPPY_MONTHS, PUPPY_MONTHS, ADULT_MONTHS])(
    'accepts the calcium in a small recipe the app balanced itself (%i months)',
    (ageMonths) => {
      const ratio = balancedRatio([line('chicken_thigh', 100), autoEggshell], ageMonths) ?? 0
      expect(calciumResult(ratio, ageMonths).type).toBe('ok')
    },
  )
})
