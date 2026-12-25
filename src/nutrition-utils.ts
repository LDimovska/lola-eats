import type { Ingredient, RecipeLine } from './nutrition-data'
import { EGGSHELL_POWDER_ID, INGREDIENTS_BY_ID } from './nutrition-data'

export interface NutritionTotals {
  totalGrams: number
  totalCalories: number
  proteinGrams: number
  fatGrams: number
  carbGrams: number
  calciumMg: number
  phosphorusMg: number
  caloriesFromProtein: number
  caloriesFromFat: number
  caloriesFromCarb: number
  proteinPctCalories: number
  fatPctCalories: number
  carbPctCalories: number
  calciumToPhosphorusRatio: number | null
}

/** Wording approved by the owner (docs/rules.md, rule 6). Keep it visible in the app. */
export const DISCLAIMER =
  'These numbers come from research and AI, not from a certified veterinary nutritionist, and they can contain mistakes. Please check with a vet or veterinary nutritionist before changing your dog\'s diet.'

export type GuidelineType = 'ok' | 'warning' | 'info'

export interface GuidelineResult {
  type: GuidelineType
  title: string
  message: string
}

/**
 * Simple profile for your dog, used to scale energy recommendations.
 *
 * Energy calculations for adults follow WSAVA-style maintenance energy ranges
 * (puppies use FEDIAF's formula, see estimateDailyEnergyRequirement):
 * - Inactive adult: ~95 kcal × BWkg^0.75
 * - Active adult: ~130 kcal × BWkg^0.75
 * See: "Calorie Ranges for an Average Healthy Adult Dog in Ideal Body Condition"
 * (WSAVA Global Nutrition Committee, updated July 2020).
 */
export type ActivityLevel = 'inactive' | 'normal' | 'active'

export interface DogProfile {
  breed: string
  weightKg: number
  /** Age in months (e.g. 6 for 6 months, 36 for 3 years). */
  ageMonths: number
  sex: 'male' | 'female'
  neuterStatus: 'intact' | 'neutered'
  activityLevel: ActivityLevel
  /** Used for puppies only: energy needs depend on how much growing is left. */
  expectedAdultWeightKg?: number
}

export interface EnergyRecommendation {
  estKcalPerDay: number | null
  rangeLowKcalPerDay: number | null
  rangeHighKcalPerDay: number | null
}

const EMPTY_TOTALS: NutritionTotals = {
  totalGrams: 0,
  totalCalories: 0,
  proteinGrams: 0,
  fatGrams: 0,
  carbGrams: 0,
  calciumMg: 0,
  phosphorusMg: 0,
  caloriesFromProtein: 0,
  caloriesFromFat: 0,
  caloriesFromCarb: 0,
  proteinPctCalories: 0,
  fatPctCalories: 0,
  carbPctCalories: 0,
  calciumToPhosphorusRatio: null,
}

export function computeNutrition(
  recipeLines: RecipeLine[],
  customIngredients?: Ingredient[],
): NutritionTotals {
  if (!recipeLines.length) {
    return { ...EMPTY_TOTALS }
  }

  const ingredientById: Record<string, Ingredient> = customIngredients
    ? customIngredients.reduce((acc, ingredient) => {
        acc[ingredient.id] = ingredient
        return acc
      }, {} as Record<string, Ingredient>)
    : INGREDIENTS_BY_ID

  const totals: NutritionTotals = { ...EMPTY_TOTALS }

  for (const line of recipeLines) {
    if (!line.ingredientId || line.grams <= 0) continue
    const ingredient = ingredientById[line.ingredientId]
    if (!ingredient) continue

    const factor = line.grams / 100

    totals.totalGrams += line.grams
    totals.totalCalories += ingredient.caloriesPer100g * factor
    totals.proteinGrams += ingredient.proteinPer100g * factor
    totals.fatGrams += ingredient.fatPer100g * factor
    totals.carbGrams += ingredient.carbPer100g * factor
    totals.calciumMg += ingredient.calciumMgPer100g * factor
    totals.phosphorusMg += ingredient.phosphorusMgPer100g * factor
  }

  // Derive calories from macros for percentage calculations.
  totals.caloriesFromProtein = totals.proteinGrams * 4
  totals.caloriesFromFat = totals.fatGrams * 9
  totals.caloriesFromCarb = totals.carbGrams * 4

  const macroCalories =
    totals.caloriesFromProtein + totals.caloriesFromFat + totals.caloriesFromCarb

  const baseCalories = totals.totalCalories || macroCalories

  if (baseCalories > 0) {
    totals.proteinPctCalories = (totals.caloriesFromProtein / baseCalories) * 100
    totals.fatPctCalories = (totals.caloriesFromFat / baseCalories) * 100
    totals.carbPctCalories = (totals.caloriesFromCarb / baseCalories) * 100
  }

  if (totals.phosphorusMg > 0) {
    totals.calciumToPhosphorusRatio = totals.calciumMg / totals.phosphorusMg
  } else {
    totals.calciumToPhosphorusRatio = null
  }

  return totals
}

interface CalciumPhosphorusRule {
  /** Ca:P the automatic eggshell amount aims for. */
  target: number
  /** Above this, a gentle note. */
  noteAbove: number
  /** Above this, a warning. */
  warnAbove: number
  /** Who the rule is for, as shown in messages. */
  label: string
}

/**
 * Ca:P rules by age, from docs/nutrition-rules.md. Targets are the owner's;
 * warning limits are FEDIAF's (September 2025, Table III-3a) for dogs with an
 * adult weight up to 15 kg.
 */
const YOUNG_PUPPY_CA_P: CalciumPhosphorusRule = {
  target: 1.4,
  noteAbove: 1.6,
  warnAbove: 1.6,
  label: 'puppies up to 3 months old',
}
const PUPPY_CA_P: CalciumPhosphorusRule = {
  target: 1.4,
  noteAbove: 1.8,
  warnAbove: 1.8,
  label: 'puppies over 3 months old',
}
const ADULT_CA_P: CalciumPhosphorusRule = {
  target: 1.1,
  noteAbove: 1.2,
  warnAbove: 2,
  label: 'adult dogs',
}

/**
 * FEDIAF's stricter limit ends at 14 weeks (about 3.2 months). Age is stored in
 * whole months, so the stricter limit is kept through month 3.
 */
const YOUNG_PUPPY_MAX_MONTHS = 3
const MINI_PUPPY_ADULT_CUTOFF_MONTHS = 12

/** An age of 0 means it is missing, so the dog is treated as an adult. */
export function isPuppy(ageMonths: number | undefined): boolean {
  return ageMonths != null && ageMonths > 0 && ageMonths < MINI_PUPPY_ADULT_CUTOFF_MONTHS
}

function getCalciumPhosphorusRule(ageMonths: number | undefined): CalciumPhosphorusRule {
  if (ageMonths == null || !Number.isFinite(ageMonths) || ageMonths <= 0) return ADULT_CA_P
  if (ageMonths <= YOUNG_PUPPY_MAX_MONTHS) return YOUNG_PUPPY_CA_P
  return isPuppy(ageMonths) ? PUPPY_CA_P : ADULT_CA_P
}

/**
 * Returns recipe lines with the automatic eggshell amount filled in, so the recipe
 * reaches the Ca:P target for the dog's age. Phosphorus and calcium are counted from
 * every ingredient. Only a line with ingredientId === EGGSHELL_POWDER_ID and
 * auto === true is changed.
 */
export function getEffectiveRecipeLines(lines: RecipeLine[], ageMonths: number): RecipeLine[] {
  const autoEggshellIndex = lines.findIndex(
    (l) => l.ingredientId === EGGSHELL_POWDER_ID && l.auto === true,
  )
  if (autoEggshellIndex < 0) return lines

  let phosphorusMg = 0
  let calciumFromOthersMg = 0

  for (let i = 0; i < lines.length; i++) {
    if (i === autoEggshellIndex) continue
    const line = lines[i]
    const ing = INGREDIENTS_BY_ID[line.ingredientId]
    if (!ing || line.grams <= 0) continue
    const factor = line.grams / 100
    phosphorusMg += ing.phosphorusMgPer100g * factor
    calciumFromOthersMg += ing.calciumMgPer100g * factor
  }

  const requiredCalciumMg = phosphorusMg * getCalciumPhosphorusRule(ageMonths).target
  const needCalciumMg = requiredCalciumMg - calciumFromOthersMg
  const eggshellIng = INGREDIENTS_BY_ID[EGGSHELL_POWDER_ID]
  const caPer100g = eggshellIng?.calciumMgPer100g ?? 40000
  const gramsEggshell =
    needCalciumMg <= 0 ? 0 : (needCalciumMg / caPer100g) * 100
  const rounded = Math.round(gramsEggshell * 10) / 10

  const result = lines.slice()
  result[autoEggshellIndex] = {
    ...lines[autoEggshellIndex],
    grams: rounded,
  }
  return result
}

const MIN_PROFILE_WEIGHT_KG = 1
const MAX_PROFILE_WEIGHT_KG = 60

function clampWeightKg(weightKg: number): number {
  if (!Number.isFinite(weightKg)) return 0
  if (weightKg < MIN_PROFILE_WEIGHT_KG) return MIN_PROFILE_WEIGHT_KG
  if (weightKg > MAX_PROFILE_WEIGHT_KG) return MAX_PROFILE_WEIGHT_KG
  return weightKg
}

const NO_ENERGY_ESTIMATE: EnergyRecommendation = {
  estKcalPerDay: null,
  rangeLowKcalPerDay: null,
  rangeHighKcalPerDay: null,
}

/** FEDIAF's puppy formula is valid from 8 weeks; age is stored in whole months. */
const PUPPY_ENERGY_MIN_MONTHS = 2

/**
 * FEDIAF (September 2025, Table VII-8b), 8 weeks to 1 year:
 * (254.1 - 135 x current weight / expected adult weight) x current weight^0.75.
 * It gives an average only, so there is no range.
 */
function estimatePuppyEnergy(profile: DogProfile): EnergyRecommendation {
  const { ageMonths, weightKg, expectedAdultWeightKg: adultKg } = profile
  if (ageMonths < PUPPY_ENERGY_MIN_MONTHS) return NO_ENERGY_ESTIMATE
  if (!Number.isFinite(weightKg) || weightKg <= 0) return NO_ENERGY_ESTIMATE
  if (adultKg == null || !Number.isFinite(adultKg) || adultKg <= 0) return NO_ENERGY_ESTIMATE

  // A puppy already at or above its expected adult weight counts as fully grown.
  const grown = Math.min(weightKg / adultKg, 1)
  return {
    ...NO_ENERGY_ESTIMATE,
    estKcalPerDay: (254.1 - 135 * grown) * Math.pow(weightKg, 0.75),
  }
}

/**
 * Estimate daily energy requirements (kcal/day).
 *
 * Puppies: see estimatePuppyEnergy. Adults use WSAVA-style MER:
 * - Low end of range: 95 kcal × BWkg^0.75  (inactive adult)
 * - High end of range: 130 kcal × BWkg^0.75 (active adult)
 * - Central estimate depends on activity level:
 *   - inactive: 95
 *   - normal: midpoint between 95 and 130 (~112.5)
 *   - active: 130
 *
 * This is intentionally simple and meant for rough checking only.
 */
export function estimateDailyEnergyRequirement(profile: DogProfile): EnergyRecommendation {
  if (isPuppy(profile.ageMonths)) return estimatePuppyEnergy(profile)

  const weightKg = clampWeightKg(profile.weightKg)

  if (!weightKg || weightKg <= 0) return NO_ENERGY_ESTIMATE

  const bw075 = Math.pow(weightKg, 0.75)
  const low = 95 * bw075
  const high = 130 * bw075

  let factor: number
  switch (profile.activityLevel) {
    case 'inactive':
      factor = 95
      break
    case 'active':
      factor = 130
      break
    default:
      factor = (95 + 130) / 2
  }

  const est = factor * bw075

  return {
    estKcalPerDay: est,
    rangeLowKcalPerDay: low,
    rangeHighKcalPerDay: high,
  }
}

export interface GuidelineContext {
  profile?: DogProfile
  energy?: EnergyRecommendation | null
}


export function evaluateGuidelines(
  totals: NutritionTotals,
  context?: GuidelineContext,
): GuidelineResult[] {
  const results: GuidelineResult[] = []

  if (totals.totalGrams <= 0 || totals.totalCalories <= 0) {
    results.push({
      type: 'info',
      title: 'No recipe yet',
      message: 'Add some ingredients and amounts to see nutrition and guidelines.',
    })
    return results
  }

  const macroCalories =
    totals.caloriesFromProtein + totals.caloriesFromFat + totals.caloriesFromCarb

  if (macroCalories <= 0) {
    results.push({
      type: 'info',
      title: 'Not enough macro data',
      message:
        'The current ingredients do not have enough macro information to estimate protein, fat, and carbohydrate balance.',
    })
  } else {
    const p = totals.proteinPctCalories
    const f = totals.fatPctCalories
    const c = totals.carbPctCalories

    results.push({
      type: 'info',
      title: 'Macronutrient balance (approximate)',
      message: `About ${p.toFixed(0)}% of calories from protein, ${f.toFixed(
        0,
      )}% from fat, and ${c.toFixed(
        0,
      )}% from carbohydrate. These are approximate values for rough checking only.`,
    })

    if (p < 20) {
      results.push({
        type: 'warning',
        title: 'Low protein',
        message:
          'Protein provides less than about 20% of calories. Many dogs do better with higher protein diets; consider increasing lean meat or egg.',
      })
    } else if (p > 50) {
      results.push({
        type: 'warning',
        title: 'Very high protein',
        message:
          'Protein provides more than about 50% of calories. This is not always a problem, but it can be intense for some dogs; consider balancing with appropriate fat and carbohydrate sources.',
      })
    }

    if (f < 10) {
      results.push({
        type: 'warning',
        title: 'Very low fat',
        message:
          'Fat provides less than about 10% of calories. Some fat is useful for energy and palatability; consider adding an appropriate fat source (for example fish oil).',
      })
    } else if (f > 60) {
      results.push({
        type: 'warning',
        title: 'Very high fat',
        message:
          'Fat provides more than about 60% of calories. Very high-fat meals can be hard on the pancreas and stomach; discuss with your vet if you are aiming for a very high-fat diet.',
      })
    }
  }

  if (totals.calciumMg <= 0 && totals.phosphorusMg <= 0) {
    results.push({
      type: 'info',
      title: 'No calcium/phosphorus data',
      message:
        'This recipe does not currently include ingredients with calcium and phosphorus data. Balanced calcium and phosphorus are important, especially for growing dogs.',
    })
  } else if (totals.phosphorusMg <= 0 && totals.calciumMg > 0) {
    results.push({
      type: 'warning',
      title: 'Calcium without phosphorus',
      message:
        'Calcium appears in the recipe but phosphorus is very low or missing. Dogs need both; most real-world recipes will have some phosphorus from meat, organs, or grains.',
    })
  } else if (totals.calciumToPhosphorusRatio != null) {
    const rule = getCalciumPhosphorusRule(context?.profile?.ageMonths)
    // Compare the same two decimals the summary shows, so the two never disagree.
    const ratio = Math.round(totals.calciumToPhosphorusRatio * 100) / 100
    const shown = `${ratio.toFixed(2)}:1`

    if (ratio < 1) {
      results.push({
        type: 'warning',
        title: 'Low calcium relative to phosphorus',
        message: `The calcium-to-phosphorus ratio is ${shown}, below 1:1. For ${rule.label}, aim for about ${rule.target}:1; adding eggshell powder can balance it.`,
      })
    } else if (ratio > rule.warnAbove) {
      results.push({
        type: 'warning',
        title: 'High calcium relative to phosphorus',
        message: `The calcium-to-phosphorus ratio is ${shown}, above the FEDIAF maximum of ${rule.warnAbove}:1 for ${rule.label}. Too much calcium can be a problem, especially for growing dogs; aim for about ${rule.target}:1.`,
      })
    } else if (ratio > rule.noteAbove) {
      results.push({
        type: 'info',
        title: 'Calcium is a little high',
        message: `The calcium-to-phosphorus ratio is ${shown}. That is within the FEDIAF maximum of ${rule.warnAbove}:1 for ${rule.label}, but above the 1–${rule.noteAbove}:1 this app aims for.`,
      })
    } else {
      results.push({
        type: 'ok',
        title: 'Calcium to phosphorus ratio is in range',
        message: `The calcium-to-phosphorus ratio is ${shown}, within 1–${rule.noteAbove}:1 for ${rule.label}. These are approximate values; please confirm them with a veterinary nutrition professional for your dog.`,
      })
    }
  }

  const energy = context?.energy
  const profile = context?.profile

  if (energy?.estKcalPerDay && energy.estKcalPerDay > 0 && totals.totalCalories > 0) {
    const pctOfDaily = (totals.totalCalories / energy.estKcalPerDay) * 100

    const weightPart =
      profile && Number.isFinite(profile.weightKg) && profile.weightKg > 0
        ? ` of about ${profile.weightKg.toFixed(1)} kg`
        : ''

    const lowerBreed = profile?.breed.toLowerCase() ?? ''
    const breedQualifier = lowerBreed.includes('poodle') ? ' poodle' : ''

    const basis = isPuppy(profile?.ageMonths)
      ? `for a${breedQualifier} puppy${weightPart}. This estimate is based on FEDIAF's formula for growing puppies`
      : `for a${breedQualifier || ' dog'}${weightPart} with a ${
          profile?.activityLevel ?? 'normal'
        } activity level. This estimate is based on WSAVA-style maintenance energy ranges`

    results.push({
      type: 'info',
      title: 'Energy compared with estimated daily needs',
      message: `If this meal were fed once per day, it would provide roughly ${pctOfDaily.toFixed(
        0,
      )}% of the estimated daily calories ${basis} and is meant for rough checking only.`,
    })
  }

  results.push({
    type: 'info',
    title: 'Important note',
    message: DISCLAIMER,
  })

  return results
}

