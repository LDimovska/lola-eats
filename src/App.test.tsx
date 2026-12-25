import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import App from './App'
import { DISCLAIMER } from './nutrition-utils'

it('shows the disclaimer at the bottom of the page, even before a recipe is started', () => {
  const footer = renderToStaticMarkup(<App />).split('<footer')[1]
  expect(footer).toContain(renderToStaticMarkup(<>{DISCLAIMER}</>))
})

it('says how to choose between the raw and cooked version of an ingredient', () => {
  expect(renderToStaticMarkup(<App />)).toContain('only if you weighed the food after cooking')
})
