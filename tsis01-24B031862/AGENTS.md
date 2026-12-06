# Agent instructions

## Scope
A static personal website in Kazakh (kk), Russian (ru) and English (en). One page, `src/index.html`, with sections for intro, education, subjects, activities, projects, plans, contact and privacy. No backend, no database, no login, no analytics.

## Commands
- Run locally: `python -m http.server 8000` in `src/`, then open http://localhost:8000
- Deploy: upload the content of `src/` to InfinityFree `htdocs`
- Search for problems before a commit: `grep -rn "http://" src/` and `grep -rniE "password|token|secret|api[_-]?key" .`

## Conventions
- Plain HTML, CSS and vanilla JavaScript. No framework, no npm packages, no CDN, no external fonts or images.
- Files: `src/index.html`, `src/css/style.css`, `src/js/translations.js`, `src/js/main.js`, `src/assets/`.
- All visible text, page title, meta description, aria-labels and alt texts live in `translations.js` with the same keys in kk, ru and en. Elements use `data-i18n`.
- Required markup (an automated checker reads it): `data-testid="lang-kk"`, `"lang-ru"`, `"lang-en"` on the language buttons, `data-testid="menu"` on the mobile menu button, `data-section` on content blocks (intro, education, subjects, activities, projects, plans, contact, privacy), and `<html lang>` that follows the chosen language.
- Every image has alt text. Use `<meta charset="utf-8">`, a viewport meta tag and a meaningful `<title>`.
- Never invent facts about the owner. Use only the facts in `docs/02_content_privacy.md`.
- Never publish a phone number, home address, grades, documents or private photos.
- Every reused asset is listed in `LICENSES.md`.
- Commit often with a message that says what changed.

## Acceptance criteria
The criteria AC-01 to AC-09 in `docs/requirements.csv` must pass. Results are in `docs/tests.csv`.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
