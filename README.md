# TSIS #01 personal website

## Student
- Name: [НАПИШИ ИМЯ И ФАМИЛИЮ]
- Student ID: [НАПИШИ STUDENT ID]
- Group: [НАПИШИ ТОЧНО КАК В ФОРМЕ: Tue, 13 - 16 / Tue, 16 - 19 / Thu, 14 - 17]
- University: KBTU, major: [НАПИШИ МАЖОР]

## Links
- Live site: https://[НАПИШИ ТВОЙ-САБДОМЕН].freedev.app
- Repository: https://github.com/[НАПИШИ GITHUB-ЛОГИН]/tsis01-[НАПИШИ STUDENT ID]
- Release tag: v1.0
- Vibe coding platform: [НАПИШИ Bolt.new или другую платформу]

## Scope
A personal website in Kazakh, Russian and English. It shows my education at KBTU, completed subjects, activities, projects, plans and a contact method. It is one static page with anchor navigation. It has no login, no database and no server code. Personal data that stays private: phone number, home address, grades, documents, private photos.

## How to run
No build step and no dependencies.
1. Open `src/index.html` in a browser, or
2. run `python -m http.server 8000` inside `src/` and open http://localhost:8000.

To deploy: upload the content of `src/` to `htdocs` with the InfinityFree File Manager and open the HTTPS address of the subdomain.

## Repository map
- `src/` website files, as uploaded to htdocs
- `docs/` requirements, privacy, design, tests, AI review, deployment, reflection, checkpoints
- `docs/diagrams/` Mermaid sources, sitemap, desktop and mobile wireframes
- `docs/evidence/` screenshots, the initial prompt and the first output
- `ai/` saved AI exchanges
- `submission/` files for grading

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
