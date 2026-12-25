import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import App, { DogProfileForm } from './App'
import type { DogProfile } from './nutrition-utils'
import { DISCLAIMER } from './nutrition-utils'

it('shows the disclaimer at the bottom of the page, even before a recipe is started', () => {
  const footer = renderToStaticMarkup(<App />).split('<footer')[1]
  expect(footer).toContain(renderToStaticMarkup(<>{DISCLAIMER}</>))
})

it('says how to choose between the raw and cooked version of an ingredient', () => {
  expect(renderToStaticMarkup(<App />)).toContain('only if you weighed the food after cooking')
})

it.each([
  [11, true],
  [12, false],
])('at %i months, asks for the expected adult weight: %s', (ageMonths, asks) => {
  const profile: DogProfile = {
    breed: 'Miniature Poodle',
    weightKg: 3,
    ageMonths,
    sex: 'female',
    neuterStatus: 'intact',
    activityLevel: 'normal',
  }
  const form = renderToStaticMarkup(<DogProfileForm profile={profile} onChange={() => {}} />)
  expect(form.includes('Expected adult weight')).toBe(asks)
})
