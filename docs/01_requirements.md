# Requirements baseline

## Target audience
- Teachers and admission committees who want a quick view of my studies at KBTU.
- Recruiters and internship hosts who look for skills, projects and a safe way to contact me.
- Classmates and friends who read in Kazakh, Russian or English.
- Visitors on phones, who are probably most of the people above.

## User goals
- Find out who I am and what I study in under a minute.
- Read everything in the language they choose and keep their place on the page.
- See real projects and activities, not marketing text.
- Contact me without seeing my phone number or address.

## Scope
A static personal website in Kazakh, Russian and English with an introduction, education, completed subjects, activities and achievements, projects, future plans, contact and a short privacy statement. It is one page with anchor navigation, a language switcher in the header and a menu button on small screens. It is hosted on InfinityFree and opened over HTTPS.

## Constraints
- Free hosting and a free subdomain only. Nothing is bought.
- Static files only: HTML, CSS, JavaScript. No backend, no database.
- Deadline: 2026-12-06, 23:59 (UTC+5).
- I work alone and have to explain every line of code.
- The automated checker needs fixed attributes: `data-testid` on the language and menu buttons, `data-section` on content blocks, and `<html lang>` that changes with the language.

## Risks
| Risk | Effect | Mitigation |
| --- | --- | --- |
| The AI writes wrong or stiff Kazakh | Misleading text | I read every Kazakh line myself and ask Amina to read it |
| The AI invents facts about me | False claims on the site | I give it the facts and check each sentence against them |
| Generated code adds external scripts or fonts | Insecure or broken assets | AGENTS.md forbids them and I search the code for `http://` and CDN links |
| Free hosting is slow or down | Site not reachable during grading | Source is in GitHub; I test the public URL more than once |
| Too much personal data | Privacy harm | Classification table in 02_content_privacy.md, checked before the tag |
| Not enough time | Incomplete submission | Two iterations, core features first |

## Exclusions
- Login or any private area (`has_auth` is false).
- A contact form with a server, comments, analytics, cookie banners.
- Grades, certificates, phone number, home address, private photos.

## Backlog and iterations
| Priority | Item | Requirement | Iteration |
| --- | --- | --- | --- |
| 1 | Language switcher KK / RU / EN with `<html lang>` | FR-01 | 1 |
| 2 | Intro, education, subjects | FR-02, FR-03, FR-04 | 1 |
| 3 | Responsive layout and mobile menu | NFR-01 | 1 |
| 4 | Semantic HTML, alt text, keyboard use | NFR-02 | 1 |
| 5 | Activities and achievements | FR-05 | 1 |
| 6 | Projects and plans | FR-06, FR-07 | 2 |
| 7 | Contact and privacy statement | FR-08, NFR-03 | 2 |
| 8 | HTTPS-only and performance checks | NFR-04, NFR-05 | 2 |

Requirement IDs, user stories and acceptance criteria are in `docs/requirements.csv`.

### What changed after each checkpoint
- Checkpoint 01 (06.12.2026)
- Checkpoint 02 (06.12.2026)