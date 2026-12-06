# TSIS #01 personal website

Personal website for the Software Engineering course (TSIS #01) at KBTU. It is available in Kazakh, Russian and English and works on desktop and mobile.

## Student
- Name: Kyzyr Balzhan
- Student ID: 24B031862
- Group: Tue, 13 - 16
- University: Kazakh-British Technical University (KBTU), major: Information Systems

## Links
- Live site: https://24b031862.freedev.app
- Repository: https://github.com/bkyzyr/tsis01-24B031862
- Release tag: v1.0
- Vibe coding platform: Bolt.new

## Scope
The site presents my education at KBTU, completed subjects, hobbies, achievements, extracurricular activities, projects, future plans, a contact method and a short privacy statement. It is one static page with anchor navigation and a language switcher (KK, RU, EN) in the header. On small screens the navigation collapses into a menu button.

Not included: login, database, server code, analytics, cookies, contact form. Not published: phone number, home address, grades, documents, private photos.

## How to run
There is no build step and there are no dependencies.

1. Open `src/index.html` in a browser, or
2. run `python -m http.server 8000` inside the `src/` folder and open http://localhost:8000.

To deploy, upload the content of `src/` into the `htdocs` folder of the InfinityFree account with the File Manager. Then open the HTTPS address of the subdomain.

## Commands
- Run locally: `cd src && python -m http.server 8000`
- Find insecure assets before a commit: `grep -rn "http://" src/`
- Find secrets before a commit: `grep -rniE "password|token|secret|api[_-]?key" .`
- Create the release: `git tag v1.0` and `git push origin v1.0`

## Conventions
- Plain HTML, CSS and vanilla JavaScript. No framework, no npm packages, no CDN, no external fonts or images.
- All visible text, the page title, the meta description, aria-labels and image alt texts are in `src/js/translations.js`, with the same keys for `kk`, `ru` and `en`. Elements use `data-i18n`.
- Required markup for the automated checks:
  - `data-testid="lang-kk"`, `"lang-ru"`, `"lang-en"` on the language buttons and `data-testid="menu"` on the mobile menu button;
  - `data-section` on content blocks: intro, education, subjects, activities, projects, plans, contact, privacy;
  - `<html lang>` changes with the selected language.
- Every image has alt text. Pages use `<meta charset="utf-8">`, a viewport meta tag and a meaningful `<title>`.
- Every reused asset is listed in `LICENSES.md`.
- Commit messages say what changed.

## Acceptance criteria
The site is done when acceptance criteria AC-01 to AC-09 in `docs/requirements.csv` pass. In short:
- The site can be read in Kazakh, Russian and English, and `<html lang>` follows the choice.
- KBTU, the major and the previous school are visible in the education section.
- Only an email address and links are shown for contact. There is no phone number or home address.
- There is no horizontal scrolling at 375 px, and the mobile menu works.
- Project and contact links open over HTTPS and are not broken.
- Every image has alt text.

Test results are in `docs/tests.csv`. The requirement-to-test traceability is in `docs/04_testing.md` and in `submission/01_Report.pdf`.

## Repository map
- `src/` website files, as uploaded to htdocs
  - `index.html`, `css/style.css`, `js/translations.js`, `js/main.js`, `assets/`
- `docs/` requirements, content and privacy, design, testing, AI review, deployment, reflection, checkpoints
  - `requirements.csv`, `tests.csv`
  - `diagrams/` Mermaid sources, sitemap, desktop and mobile wireframes
  - `evidence/` screenshots, the initial prompt and the first output
- `ai/` saved AI exchanges (`exchange-01.md` to `exchange-06.md`)
- `submission/` files for grading: `01_Report.pdf`, `02_Source.txt`, `03_AI_Evidence.pdf`, `04_Demo.txt`, `05_presentation.pptx`
- `AGENTS.md` instructions for AI coding tools
- `LICENSES.md` source, owner and license of every reused item
- `submission.json` data for the automated checker

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.