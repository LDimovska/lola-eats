# Lola Eats: Design Guidelines

_Last updated: 2026-12-22. These may change; the owner has said the look is not final._

## Feel

- **Easy to use:** a new owner understands each screen without explanation.
- **Uncluttered:** one main task per screen; secondary details are tucked away until asked for.
- **Modern:** clean, light, current.
- **Reference:** Yazio (personal nutrition tracker). To confirm which parts of Yazio to borrow (e.g. card layout, progress rings for macros, large headline numbers, friendly colour accents).

## Devices

- Progressive Web App, installable on a phone home screen.
- **Mobile-first:** design for a phone screen, then widen for desktop.
- Touch targets at least 44 × 44 px.

## Tone of warnings and messages

- **Gentle, not strict.** Phrase issues as guidance ("This recipe is a bit low on calcium; adding 1 g eggshell would balance it"), not alarms.
- **Always honest about uncertainty.** The user must know mistakes can happen and that the numbers come from research and AI, not a certified veterinary nutritionist.
- Status colours: green = within range, amber = worth a look, neutral/blue = information. Avoid red unless something is clearly unsafe.
- One short disclaimer visible on result screens; the full disclaimer one tap away.

## Layout and content

- Lead with the answer: "Balanced for Lola" or "2 things to adjust", then the detail.
- **Recipe and guidelines share one screen.** Side by side on a wide screen. On a phone, a short progress summary ("7 of 10 met") stays visible while editing and opens the full list.
- Each guideline shows its state (met, not yet met, too high, no data), the current value and the target. "Not yet met" looks neutral while a recipe is being built, not like an error.
- Every percentage says what it is a percentage of: dry matter, calories or total weight. A short explanation of dry matter is one tap away.
- Numbers rounded for reading (kcal to whole numbers, grams to 0.1 g for supplements, whole grams otherwise).
- Units always shown (g, mg, kcal).
- Ingredient names in plain words.

## Visual identity

- Colours: _to decide._
- Fonts: _to decide._
- Logo / icon: _to decide_ (needed for the PWA icon in Phase 4).

## Accessibility

- Colour is never the only signal: pair it with an icon or text.
- Text contrast at least WCAG AA.
- All form fields labelled.

## Open questions

- Which Yazio elements do you like most? Any you dislike?
- Light mode only, or dark mode too?
- Any colour you want associated with Lola Eats?
