# AI workflow and agentic review

## Context given to the agent
I gave the reviewer: the requirements and acceptance criteria (`docs/requirements.csv`), the required markup list, the privacy rules, and all site files (`index.html`, `css/style.css`, `js/translations.js`, `js/main.js`). I asked it to check requirements, security, accessibility and maintainability. Tool: Claude, model: Sonnet 5.5, date: 2026-12-06. The exact prompt and full answer are in `ai/exchange-06.md`.

## Review findings
| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | index.html #intro .intro-lead and translations.js intro.text (en, kk, ru) say "first-year", but education.kbtuMeta says "3rd year". This contradicts FR-02 and FR-03 and fails AC-04 accuracy.
Fix: pick the correct year and change all six strings together. | accepted | because it follows directly from the code | commit number 6 |
| R-02 | education.schoolTitle is "SITE" with the meta "My previous school". SITE is also the name of KBTU's School of Information Technology and Engineering. If it is your faculty, FR-03 and AC-04 (previous school) are not met. If it is a real school, give its full name.
Fix: use the full school name in all three languages, or replace the entry. | commit number 6 |
| R-03 | #projects contains only a placeholder, so FR-06 ("shows projects") is not met yet. AC-08 passes only trivially.
Fix: add at least one project with a safe HTTPS link, or record this as a known gap in the README. | accepted | it needs a browser | commit number 6 |
| R-04 | I cannot see the README or AGENTS file (NFR-06). I also cannot confirm that https://github.com/bkyzyr exists (AC-08).
Fix: open the link and send me the two docs if you want them reviewed. | corrected | it needs a browser | commit number 6 |
| R-05 | In the Kazakh text:

subjects.webText has "тәжіриберім", which looks like a misspelling of "тәжірибем" and is ungrammatical in context.
subjects.dbText is a sentence fragment with no main verb.
intro.text uses "тату" (peaceful, harmonious) for "friendly", and a word like "ашық" or "қарым-қатынасқа ашық" may fit better. | rejected | it needs a native speaker | commit number 6 |
