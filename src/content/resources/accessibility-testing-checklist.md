---
title: "Web Accessibility Testing Checklist (WCAG 2.2 AA)"
description: "A practical WCAG checklist for testers: keyboard, screen readers, forms, colour, media and the tools to automate part of it."
type: "Checklist"
access: "free"
topic: "Manual"
---

## Why it matters

Around one in six people live with a disability. Accessibility is also a legal requirement in many countries, and accessible sites are easier for everyone to use. Automated tools catch roughly a third of issues; the rest needs a human.

## Keyboard

- [ ] Every interactive element can be reached with Tab and used with Enter or Space
- [ ] Focus order follows the visual order
- [ ] Focus is always visible (no `outline: none` without a replacement)
- [ ] No keyboard traps; Esc closes dialogs and focus returns to the trigger
- [ ] Skip link to main content on pages with long navigation
- [ ] Custom widgets (menus, tabs, sliders) follow expected arrow-key behaviour

## Screen readers

- [ ] Page has a meaningful `<title>` and one `<h1>`
- [ ] Headings form a logical outline (h1 → h2 → h3, no skipping for styling)
- [ ] Landmarks: header, nav, main, footer
- [ ] Images have useful alt text; decorative images have `alt=""`
- [ ] Icon-only buttons have an accessible name (`aria-label`)
- [ ] Links make sense out of context (not "click here")
- [ ] Dynamic updates (toasts, errors, cart count) are announced (`aria-live`)

Test with NVDA (Windows, free), VoiceOver (Mac and iPhone), TalkBack (Android).

## Forms

- [ ] Every input has a visible label tied to it (`<label for>`)
- [ ] Required fields are indicated in text, not only with colour or an asterisk
- [ ] Errors are described in text, next to the field, and announced
- [ ] Errors explain how to fix the problem
- [ ] Correct input types and `autocomplete` attributes (email, tel, name)
- [ ] No time limits, or the user can extend them

## Colour and visual

- [ ] Text contrast at least 4.5:1 (3:1 for large text and UI components)
- [ ] Information never conveyed by colour alone (errors, charts, status)
- [ ] Page works at 200% zoom and at 320 px width without horizontal scroll
- [ ] Text spacing can be increased without content being cut off
- [ ] Animations can be paused; respects `prefers-reduced-motion`
- [ ] Nothing flashes more than three times per second

## Media

- [ ] Videos have accurate captions
- [ ] Audio-only content has a transcript
- [ ] Media does not autoplay with sound

## Touch and pointer

- [ ] Targets at least 24 × 24 CSS px (44 × 44 recommended)
- [ ] Drag actions have a single-pointer alternative
- [ ] Actions trigger on release, so users can cancel by moving away

## Automate what you can

```ts
// Playwright + axe
import AxeBuilder from '@axe-core/playwright';
test('home page has no detectable a11y violations', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(results.violations).toEqual([]);
});
```

Other tools: Lighthouse (Chrome DevTools), axe DevTools extension, WAVE, Colour Contrast Analyser.

## Bug report tip

Name the WCAG criterion, e.g. "1.4.3 Contrast (Minimum): grey placeholder text #9CA3AF on white is 2.5:1", and include who is affected and how.
