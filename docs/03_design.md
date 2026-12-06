# Design

## Sitemap and wireframes
- Sitemap: `docs/diagrams/sitemap.mmd`. One page, `index.html`, with eight sections reached from the header menu.
- Wireframes: `docs/diagrams/wireframe-desktop.png` and `docs/diagrams/wireframe-mobile.png`.

## UML diagrams
- Sequence diagram of switching the language: `docs/diagrams/sequence-language-switch.mmd`
- Component diagram of the site: `docs/diagrams/component.mmd`

## Architecture and page structure
The site is static and runs in the browser. `index.html` holds the structure. `css/style.css` holds the look. `js/translations.js` holds the text of all three languages. `js/main.js` switches language, opens the mobile menu and marks the active language button. Sections carry `data-section` and text elements carry `data-i18n`. Nothing runs on the server.

## Navigation
The header has links to the sections, the three language buttons and, on screens narrower than about 768 px, a menu button. A skip link at the top jumps to the main content. After a click on a menu link the mobile menu closes.

## Language switching
`main.js` reads the saved language from `localStorage` (default `en`). For every element with `data-i18n` it writes the text from `translations.js`. It also sets `<html lang>`, the page title, the meta description and the alt texts, and marks the active button with `aria-pressed`. If a key is missing in the chosen language it uses the English text.

## Storage
Only `localStorage`, one key, `lang`. No cookies, no server storage, no database. Content is part of the files.

## Design decisions and trade-offs
| # | Decision | Alternatives | Why this one | Trade-off |
| --- | --- | --- | --- | --- |
| 1 | Keep all translations in one JavaScript file and fill the page with JavaScript | Three copies of every page (`/kk/`, `/ru/`, `/en/`); JSON files loaded with `fetch` | One structure for three languages, switching without reload, works when `index.html` is opened from disk | Text is not in the HTML source, so the page needs JavaScript. A missing key in one language is easy to overlook, so I compare the keys |
| 2 | One page with anchor navigation | Separate pages for education, projects and so on | No broken links between pages, the language choice never gets lost, less to test | The page is long, sections have no own URL and title |
| 3 | No framework or library | Bootstrap, Tailwind | Nothing to license, no external requests, I can explain every line | More CSS to write and test by hand |

## Reused components
None. Details are in `LICENSES.md`.
