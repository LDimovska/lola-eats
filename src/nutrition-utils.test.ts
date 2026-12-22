import { describe, expect, it } from 'vitest'
import type { Ingredient, RecipeLine } from './nutrition-data'
import { EGGSHELL_POWDER_ID, INGREDIENTS, INGREDIENTS_BY_ID } from './nutrition-data'
import type { ActivityLevel, DogProfile, NutritionTotals } from './nutrition-utils'
import {
  computeNutrition,
  estimateDailyEnergyRequirement,
  evaluateGuidelines,
  getEffectiveRecipeLines,
} from './nutrition-utils'

// Tests marked `it.fails` describe rules the owner has decided but the app does
// not follow yet (docs/tasks.md, Phase 1a). They pass while the app is wrong and
// break once it is fixed: then change `it.fails` to `it`.

const ADULT_MONTHS = 36
const PUPPY_MONTHS = 8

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

function titles(totals: NutritionTotals): string[] {
  return evaluateGuidelines(totals).map((r) => r.title)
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
    const lines = [line('chicken_thigh', 100), line('ground_bone_meal', 100), autoEggshell]
    expect(eggshellGrams(lines, ADULT_MONTHS)).toBe(0)
  })

  it.fails('counts phosphorus from plants too', () => {
    const meatOnly = [line('chicken_thigh', 1000), autoEggshell]
    const withPlant = [...meatOnly, line('pumpkin_seeds_ground', 100)]
    expect(eggshellGrams(withPlant, ADULT_MONTHS)).toBeGreaterThan(
      eggshellGrams(meatOnly, ADULT_MONTHS) ?? 0,
    )
  })

  it.fails('aims for 1.4:1 for puppies', () => {
    expect(balancedRatio([line('chicken_thigh', 1000), autoEggshell], PUPPY_MONTHS)).toBeCloseTo(
      1.4,
      1,
    )
  })

  it.fails('aims for 1.1:1 for adults', () => {
    expect(balancedRatio([line('chicken_thigh', 1000), autoEggshell], ADULT_MONTHS)).toBeCloseTo(
      1.1,
      1,
    )
  })
})

describe('estimateDailyEnergyRequirement', () => {
  const dog = (weightKg: number, activityLevel: ActivityLevel = 'normal'): DogProfile => ({
    breed: 'Miniature Poodle',
    weightKg,
    ageMonths: ADULT_MONTHS,
    sex: 'female',
    neuterStatus: 'neutered',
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

  it('gives no estimate when the weight is not a number', () => {
    expect(estimateDailyEnergyRequirement(dog(NaN)).estKcalPerDay).toBeNull()
  })
})

describe('evaluateGuidelines', () => {
  it('only asks for ingredients when the recipe is empty', () => {
    expect(titles(computeNutrition([]))).toEqual(['No recipe yet'])
  })

  it('always ends with the disclaimer', () => {
    const results = evaluateGuidelines(totalsWith({}))
    expect(results.at(-1)?.title).toBe('Important note')
    expect(results.at(-1)?.message).toContain('not a substitute')
  })

  it.each([
    ['Low protein', { proteinPctCalories: 19 }],
    ['Very high protein', { proteinPctCalories: 51 }],
    ['Very low fat', { fatPctCalories: 9 }],
    ['Very high fat', { fatPctCalories: 61 }],
    ['Low calcium relative to phosphorus', { calciumToPhosphorusRatio: 0.9 }],
    ['High calcium relative to phosphorus', { calciumToPhosphorusRatio: 2.1 }],
  ])('warns: %s', (title, overrides) => {
    expect(titles(totalsWith({}))).not.toContain(title)
    expect(evaluateGuidelines(totalsWith(overrides))).toContainEqual(
      expect.objectContaining({ type: 'warning', title }),
    )
  })

  it('accepts a Ca:P of 1.2:1', () => {
    expect(evaluateGuidelines(totalsWith({}))).toContainEqual(
      expect.objectContaining({
        type: 'ok',
        title: 'Calcium to phosphorus ratio is in a broad acceptable range',
      }),
    )
  })

  it('compares the recipe with the daily energy estimate', () => {
    const results = evaluateGuidelines(totalsWith({ totalCalories: 450 }), {
      energy: { estKcalPerDay: 900, rangeLowKcalPerDay: 760, rangeHighKcalPerDay: 1040 },
    })
    const energy = results.find((r) => r.title === 'Energy compared with estimated daily needs')
    expect(energy?.message).toContain('50%')
  })

  it.fails('does not warn about calcium in a puppy recipe the app balanced itself', () => {
    const lines = getEffectiveRecipeLines([line('chicken_thigh', 100), autoEggshell], PUPPY_MONTHS)
    expect(titles(computeNutrition(lines))).not.toContain('High calcium relative to phosphorus')
  })
})
