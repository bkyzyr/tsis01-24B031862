---
id: 4
date: 2026-12-06
tool: Claude
model: Sonnet 5.5
stage: debugging
---

## Exact prompt
Here is my static trilingual personal website. All my manual tests passed, but I want to find bugs I may have missed. List the 5 most likely defects or edge cases (language switching, mobile menu, keyboard use, missing translation keys, layout at 320 px, text zoom, no JavaScript). For each one, give the exact steps to reproduce it and the file and line where the problem would be. Say clearly which items you are sure about and which are guesses. Do not invent problems: if something looks correct, say so.

Code:
style.css: 1 included file
translation.js: 2 included file
main.js:3 included file
index.html: 4 included file

## Complete response
I read all four files and did not run anything, so every item below comes from reading the code. Line numbers for `main.js` are counted from your pasted text and are approximate (±2). For the CSS I point to the section comment instead, because I'd likely miscount there. Items marked **Sure** follow directly from the code. Items marked **Guess** depend on timing, device or numbers I estimated.

## Top 5 likely defects

**1. The profile photo can get stuck on the placeholder silhouette. (Sure about the logic, guess about how often it happens)**
- **Where:** `main.js`, `setupProfilePhoto()`, the `error` listener and the `check()` call (about lines 172–173).
- **Problem:** `check()` runs once at startup. If the image is still downloading, `img.complete` is false, so it hides the `<img>` and shows the fallback. Only an `error` listener is attached, and there is no `load` listener. When the photo then finishes loading, nothing swaps it in.
- **Reproduce:**
  1. Make sure `assets/profile.jpg` exists and is reasonably large.
  2. Open DevTools → Network → throttle to "Slow 3G" and tick "Disable cache".
  3. Reload.
  4. The silhouette stays permanently, even though the file loads.
- **Fix:** add `img.addEventListener("load", check);`.

**2. Most content stays invisible without JavaScript, and in print. (Sure)**
- **Where:** `style.css`, the "Fade-in on scroll" block (`@media (prefers-reduced-motion: no-preference)`, which sets `opacity: 0` on `.card`, `.timeline-item`, `.intro-text` and `.avatar`). `main.js` line 135 is the early `return` when `IntersectionObserver` is missing.
- **Problem:** the CSS hides these elements, and only JavaScript ever adds `.visible`.
- **Reproduce:**
  1. Open DevTools → Cmd/Ctrl+Shift+P → "Disable JavaScript", with OS reduced-motion off.
  2. Reload.
  3. The intro text, avatar, timeline, subject cards, activities and plans are all invisible.
  4. Resize below 768 px: the hamburger button is shown, but the nav is `display: none` and nothing can open it, so the visitor can't navigate at all.
- **Print variant:** open print preview without scrolling, and every below-the-fold card prints blank.
- **Fix:** have a tiny inline script add a `js` class to `<html>`, and scope the hidden state to `.js .card { … }`.

**3. The sticky header covers the section headings after an anchor jump. (Sure about the cause, guess about the exact pixels)**
- **Where:** `style.css`, the "Layout" section (`.section-inner` padding) plus `.site-header { position: sticky }`. There is no `scroll-margin-top` or `scroll-padding-top` anywhere.
- **Reproduce:**
  1. Resize to about 375 px wide.
  2. Open the menu and tap "Education" (or any other link).
  3. The section lands at the top of the viewport, under the header.
  4. By my estimate the header is about 64 px tall on mobile and the section padding is only 32 px, so the `<h2>` is hidden entirely. On desktop it should be about 57 px against 48 px of padding, so the top of the heading is clipped. Please verify in DevTools.
- **Fix:** `html { scroll-padding-top: 5rem; }`.

**4. The mobile menu can't scroll in short viewports, and Escape doesn't close it. (Guess)**
- **Where:** `style.css`, `@media (max-width: 768px)` → `.site-nav` has no `max-height` or `overflow-y`. `main.js` `setupMenu()` (about lines 103–128) has no `keydown` handler.
- **Reproduce:**
  1. Emulate a phone in landscape, for example 640×320.
  2. Open the menu.
  3. By my estimate the 8 links plus the language buttons are about 450 px tall, so the bottom items (Privacy, the language buttons) fall off-screen and can't be reached.
  4. With the menu open, press Esc: nothing happens.
- **Fix:** add `max-height: calc(100vh - 64px); overflow-y: auto;` to the open nav and an Esc handler that returns focus to the button.

**5. The content contradicts itself: "first-year" versus "3rd year". (Sure)**
- **Where:** `translations.js`, in all three languages. `intro.text` says first-year / бірінші курс / первом курсе, while `education.kbtuMeta` says 3rd year / 3-курс / 3-й курс.
- **Reproduce:** read the intro paragraph and then the Education card, in any language.
- **Fix:** pick one and update all six strings.

## Other things I noticed

These are real or probable but smaller:
- **Link previews show the wrong image. (Sure)** `index.html` `<head>` sets `og:image` and `twitter:image` to `https://bolt.new/static/og_default.png`. Shared links will show that generic image, not your own. There is also no `og:title` or `og:description`.
- **Card hover lift never works after the card has appeared. (Sure about the cascade)**
  - `.card.visible { transform: none }` has the same specificity as `.card:hover` and comes later in the file, so it wins.
  - The reveal block's `transition` also replaces the earlier one, so `box-shadow` stops animating.
- **Contrast fails on the active language button. (Sure, computed)** White 13.6 px text on `--accent` (#e8720c) is about 3.1:1, below the 4.5:1 AA minimum for small text.
- **Possible typo in Kazakh. (Medium confidence)** `translations.js`, `kk.subjects.webText`: "тәжіриберім" looks like it should be "тәжірибем".
- **Header may get crowded at 769–~1000 px, for example iPad portrait. (Guess)** Eight links plus the language buttons, especially in Russian or Kazakh, will probably wrap onto two lines. Because `.nav-list a` has no `white-space: nowrap`, a link like "Сабақтан тыс" can also split mid-link, and the taller header makes item 3 worse.
- **The email address may overflow at 320 px with large text (≥200%). (Guess)** `.contact-link span` can't shrink or break, so "kyzyrbalzhan@gmail.com" may cause horizontal scroll. `overflow-wrap: anywhere` would fix it.
- **There may be a brief English flash for saved kk/ru visitors. (Guess)** The static HTML is English and the language is applied by scripts at the end of `<body>`.

## Checked and looks correct

- **Translation keys:** `en`, `kk` and `ru` have identical key sets, and every `data-i18n`, `data-i18n-alt` and `data-i18n-aria-label` in `index.html` has a matching key in all three. I found no missing translations.
- **Fallback logic:** `translate()` correctly falls back to English and can't loop forever.
- **Storage:** the `localStorage` reads and writes are wrapped in try/catch, so private mode is handled.
- **State handling:** `aria-pressed` on the language buttons, `aria-expanded` on the menu, and the `resize` reset (768 matches the CSS breakpoint) all work as intended.
- **Layout at 320 px:** the grids use `minmax(240px/260px, 1fr)` inside about 288 px, so there is no overflow there. The header also fits at 100% zoom.
- **Keyboard basics:** the skip link, the `:focus-visible` outline (about 3.4:1 on the navy header) and the hidden-when-closed mobile nav, which keeps it out of the tab order, are all fine.
- **Reduced motion:** the `prefers-reduced-motion: reduce` path shows everything correctly.

## Problems found
No defect reproduced. Checked all suggestions all were not reproducible

## Changes made
No code change

## Verification sources
Every test from T-01 to T-16 was checked again