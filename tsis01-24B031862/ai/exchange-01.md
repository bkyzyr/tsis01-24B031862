---
id: 1
date: 2026-12-06
tool: Claude
model: Sonnet 5.5
stage: planning
---
## Prompt summary
Asked the assistant for the audience, scope, risks, requirements, user stories with acceptance criteria, backlog and a file structure for the site.

## Exact prompt
I am planning a university project: a personal website for my Software Engineering course (TSIS #01) at KBTU. I will build it later with an AI coding tool. Right now I only need planning documents, no code.

Context:
- Owner: Kyzyr Balzhan, student at KBTU, major: Information Systems, previous school: SITE.
- The site must support Kazakh, Russian and English, work on desktop and mobile, and be hosted on free InfinityFree hosting (static files only: HTML, CSS, JavaScript; no backend, no database, no login).
- Required content: short introduction, education (KBTU, major, previous school), completed subjects, hobbies, achievements and extracurricular activities, projects, future plans, contact, short privacy statement.
- Privacy rule: no phone number, home address, grades, documents or private photos.
- An automated checker needs: language buttons with data-testid="lang-kk", "lang-ru" and "lang-en" on every main page; <html lang> that changes with the language; content blocks marked with data-section="intro", "education", "subjects", "activities", "projects", "plans", "contact", "privacy"; <meta charset="utf-8">, a viewport meta tag and a meaningful <title>; alt text on every image; no horizontal scroll at 375 px width; HTTPS only.

Please write, in English:
1. Target audience and user goals (3 or 4 audiences).
2. Scope, exclusions, constraints, and 5 risks with a mitigation for each.
3. At least 8 functional and 6 non-functional requirements (responsiveness, usability, accessibility, privacy, security, performance, maintainability). Give each an ID: FR-01, NFR-01 and so on.
4. At least 6 user stories (US-01 and so on), each linked to a requirement and each with Given / When / Then acceptance criteria (AC-01 and so on).
5. A short prioritized backlog split into two iterations.
6. A proposed page and file structure for a static site, and a simple way to switch languages without a backend.
Keep it short and concrete. Do not write code.

## Complete response
I'll put this together as one planning document you can keep and later hand to your AI coding tool. First I'm checking how docs are created here.

Outline is up; filling section 1 (audiences) now.

Now section 2: scope, constraints and risks.

Section 3: functional and non-functional requirements.

Section 4: user stories with acceptance criteria.

Section 5: the backlog.

Last section: file structure and language switching.

Your plan is ready as a single doc, "Personal Website Plan (TSIS #01, KBTU)" — read it over, edit inline, or comment and I'll revise.

Three choices in it are mine, so check them: English is the default language, the site is one main page, and hobbies sit inside the activities block. The last section lists four open questions, including whether the checker runs JavaScript.

## Complete document in the response
Personal Website Plan (TSIS #01, KBTU)
6 дек. 2026 г. · @iykyk
1. Target audience and user goals
The site serves four audiences; each should find what they need within a minute, in their own language.
Audience
Who they are
Main goal
Key sections
Course instructor / grader
Marks TSIS #01 and runs the automated checker
Confirm every required block, language button and technical rule is present
all, especially privacy
KBTU classmates and peers
Students looking for teammates or study contacts
See what the owner built and how to get in touch
subjects, projects, activities, contact
Recruiters and internship hosts
Skim many candidates quickly
Judge skills, projects and direction at a glance
intro, education, projects, plans, contact
Family, friends, SITE alumni and mentors
Kazakh- or Russian-speaking visitors
Follow the owner's path in their own language
intro, education, activities, plans
2. Scope, exclusions, constraints and risks
The project is a small, static, three-language personal site that covers every required content block and passes the automated checker.
In scope
• Nine content areas: introduction, education, completed subjects, hobbies, achievements and extracurriculars, projects, future plans, contact, privacy statement.
• Kazakh, Russian and English versions, switched by buttons.
• Desktop and mobile layouts, down to 375 px width.
• Hosting on InfinityFree over HTTPS.
Out of scope
• Backend, database, login, admin panel or CMS.
• Contact form that sends mail (use a mailto link and public profile links instead).
• Blog, comments, cookies, tracking or analytics.
• Phone number, home address, grades, documents, private photos.
Constraints
• Static files only: HTML, CSS, JavaScript on free InfinityFree hosting.
• HTTPS only; the free SSL certificate and redirect must be switched on in the hosting panel.
• All facts come from the owner; the AI coding tool must not invent subjects, awards or projects.
• Contact uses one public email address or public profile links chosen by the owner.
Risks
ID
Risk
Mitigation
R-01
Private data leaks (grades, photo metadata, personal email)
Privacy checklist before every upload; use only a non-private avatar with metadata stripped; owner reviews all text
R-02
Checker hooks missing on some page or language (data-testid, data-section, html lang)
One shared page template and one shared switcher; a manual checklist for every page in all three languages
R-03
Weak or inconsistent translations
One translation file with identical keys per language; owner or a native speaker reviews Kazakh and Russian; English as fallback for missing keys
R-04
Hosting problems: HTTPS not active, host security checks blocking automated visitors
Create the hosting account and enable SSL first; deploy a stub page early; test the live URL with a headless browser and curl
R-05
Horizontal scroll at 375 px (long Kazakh and Russian words, wide images or tables)
Mobile-first CSS, fluid images, word wrapping; test at 375 px in all three languages
3. Requirements
Twelve functional and nine non-functional requirements cover the content, the checker hooks and the quality rules. The site is one main page (index.html) holding all eight marked blocks; hobbies sit inside the activities block.
Functional requirements
ID
Requirement
FR-01
Every main page shows three language buttons with data-testid lang-kk, lang-ru and lang-en, visible in the header without scrolling.
FR-02
Choosing a language changes all visible text, the alt texts, the page title and the html lang value (kk, ru, en) without reloading the page; the choice is remembered on the visitor's own device.
FR-03
The eight content blocks carry data-section exactly as intro, education, subjects, activities, projects, plans, contact, privacy.
FR-04
A header navigation links to every block and collapses into a menu on narrow screens.
FR-05
The intro block gives the owner's name, KBTU and the major Information Systems in two to three sentences; the education block lists KBTU, the major and the previous school SITE, with no grades or documents.
FR-06
The subjects block lists completed subjects by name, grouped by area, with no grades.
FR-07
The activities block has three labelled lists: hobbies, achievements, extracurricular activities.
FR-08
The projects block shows one card per project with title, one-line description, tools used and, if public, a link.
FR-09
The plans block states future plans for study, skills and career in a short list.
FR-10
The contact block offers one public email address or public profile links (for example GitHub, LinkedIn); no phone, no address, no form.
FR-11
The privacy block states what is published, that nothing is tracked and no cookies are used, and how to ask for removal.
FR-12
Every image has a meaningful alt text in the active language; decorative images have an empty alt.
Non-functional requirements
ID
Category
Requirement
NFR-01
Responsiveness
No horizontal scroll at 375 px width in any language; layout adapts at 375, 768 and 1280 px.
NFR-02
Usability
Any block is reachable in one tap from the navigation; touch targets are at least 44 x 44 px; the active language is clearly marked.
NFR-03
Accessibility
Semantic landmarks (header, nav, main, footer), one h1 and ordered headings; text contrast at least 4.5:1; buttons work with the keyboard, show focus and expose their selected state.
NFR-04
Privacy
No phone number, home address, grades, documents or private photos; photo metadata removed; no cookies or trackers.
NFR-05
Security
HTTPS only with redirect from HTTP; no mixed content; no third-party scripts; external links open safely; no form or input fields.
NFR-06
Performance
First load under 1 MB per page; images compressed and sized for display; mobile Lighthouse performance score of at least 90.
NFR-07
Maintainability
All text lives in three translation files with identical keys; plain HTML, CSS and JavaScript with no build step; a short README explains how to add a project or subject.
NFR-08
Technical metadata
meta charset utf-8, a viewport meta tag, and a meaningful title and description in each language.
NFR-09
Compatibility
Works in the current versions of Chrome, Firefox, Safari and Edge, on Android and iOS phones.
4. User stories and acceptance criteria
Eight stories, each linked to requirements and testable with Given / When / Then.
US-01 As a Russian-speaking visitor, I want to switch the site to Russian so that I can read it in my language. Links: FR-01, FR-02
• AC-01 Given the page is open in English, when I press the lang-ru button, then all visible text appears in Russian and html lang is ru.
• AC-02 Given I chose Russian, when I scroll through every block, then no text remains in another language and the page title is in Russian.
US-02 As a returning visitor, I want my language choice remembered so that I do not choose it on every visit. Links: FR-02
• AC-03 Given I chose Kazakh earlier on this device, when I reopen the site, then it opens in Kazakh with html lang kk.
• AC-04 Given the browser blocks local storage, when I open the site, then it still works and shows the default language.
US-03 As a grader, I want each required block clearly marked so that I can verify the content quickly. Links: FR-03, FR-05, NFR-08
• AC-05 Given the page in any language, when I inspect it, then exactly one element exists for each of the eight data-section values.
• AC-06 Given the education block, when I read it, then it names KBTU, Information Systems and SITE and shows no grades.
US-04 As a mobile visitor, I want to move around the site easily so that I can reach any block on a small screen. Links: FR-04, NFR-01, NFR-02
• AC-07 Given a 375 px wide screen, when the page loads in each language, then no horizontal scrollbar appears.
• AC-08 Given the collapsed mobile menu, when I tap a block name, then the page scrolls to that block and the menu closes.
US-05 As a recruiter, I want to see projects and activities at a glance so that I can judge the owner's profile. Links: FR-07, FR-08
• AC-09 Given the projects block, when I look at a card, then I see title, one-line description and tools, plus a link if the project is public.
• AC-10 Given the activities block, when I read it, then hobbies, achievements and extracurricular activities appear as three labelled lists.
US-06 As the owner, I want no private data published so that my privacy is protected. Links: FR-10, FR-11, NFR-04
• AC-11 Given any page in any language, when I search its text and images, then there is no phone number, home address, grade, document or private photo.
• AC-12 Given the privacy block, when I read it, then it states that nothing is tracked, no cookies are used, and how to ask for removal.
US-07 As a visitor using a keyboard or screen reader, I want accessible controls and images so that I can use the site without a mouse or sight. Links: FR-12, NFR-03
• AC-13 Given any image, when a screen reader reads the page, then the image has meaningful alt text in the active language, or an empty alt if decorative.
• AC-14 Given I use only the keyboard, when I press Tab from the top, then focus reaches the three language buttons and the navigation in order with a visible outline, and Enter or Space activates a language button.
US-08 As a grader, I want a secure, well-described site so that it meets the technical rules. Links: NFR-05, NFR-08
• AC-15 Given the http address, when I open it, then I am redirected to https and the browser shows no mixed-content warning.
• AC-16 Given the page source, when I check the head, then it has meta charset utf-8, a viewport meta tag and a title that describes the page in the active language.
5. Prioritized backlog
Iteration 1 delivers a live, checker-compliant site; iteration 2 hardens quality and prepares submission. Priorities follow MoSCoW (Must, Should, Could).
Iteration 1: working and compliant core
#
Item
Priority
Links
1
Create the hosting account, enable free SSL and HTTP to HTTPS redirect, publish a stub page
Must
NFR-05, R-04
2
Page skeleton: head metadata, header, navigation, eight data-section blocks, footer
Must
FR-03, FR-04, NFR-08
3
Language buttons, switcher and the three translation files
Must
FR-01, FR-02, US-01, US-02
4
Content for intro, education, subjects and activities (English first, then Kazakh and Russian)
Must
FR-05, FR-06, FR-07
5
Content for projects, plans, contact and privacy
Must
FR-08 to FR-11
6
Mobile-first layout with no horizontal scroll at 375 px
Must
NFR-01, US-04
7
Alt texts for all images in three languages
Must
FR-12
Iteration 2: quality and submission
#
Item
Priority
Links
8
Native-speaker review of Kazakh and Russian text
Should
R-03
9
Privacy audit of text, images and photo metadata
Must
NFR-04, US-06
10
Accessibility pass: keyboard, focus, contrast, selected state of language buttons
Should
NFR-03, US-07
11
Performance pass: compress images, reach Lighthouse 90 or more on mobile
Should
NFR-06
12
Run all acceptance criteria on the live HTTPS address at 375, 768 and 1280 px in all three languages
Must
AC-01 to AC-16
13
README for adding projects and subjects
Could
NFR-07
14
Favicon and share-preview image
Could
NFR-08
6. Page and file structure, and language switching
One main page plus shared CSS and JavaScript keeps the checker hooks in a single place.
Files
/ (hosting root)
├── index.html          one main page with the 8 data-section blocks
├── .htaccess           redirect HTTP to HTTPS
├── css/
│   └── styles.css      mobile-first styles, one file
├── js/
│   ├── i18n.js         language switcher logic
│   └── lang/
│       ├── kk.js       Kazakh texts
│       ├── ru.js       Russian texts
│       └── en.js       English texts
├── img/                compressed images, no private photos
└── README.md           how to edit texts, projects and subjects
Page layout (top to bottom)
1.  Header: site name, three language buttons, navigation.
2.  Main: intro, education, subjects, activities, projects, plans, contact, privacy, each as one block with its data-section value.
3.  Footer: year and a link back to the top.
Language switching without a backend
• Default text: index.html already contains the full English text, so the page is readable before any script runs.
• Keys: every translatable element (text, image alt, page title, meta description) has a key; the three translation files hold the same keys with Kazakh, Russian and English values.
• Loading: the translation files are loaded as ordinary script files, so no server request logic is needed and the site also works when opened locally.
• Choosing the language on load: a lang value in the address, then the saved choice, then the browser language if it is Kazakh, Russian or English, otherwise English.
• On button press: the script sets html lang, replaces every keyed text and alt, updates title and description, marks the pressed button as selected and saves the choice in the visitor's own browser storage.
• Fallback: a missing key shows the English text.
• Never translated: data-testid and data-section values stay fixed.
• Fonts: use a font that includes the Kazakh Cyrillic letters, served from the site itself.
Alternative if the checker does not run JavaScript: three folders (/kk/, /ru/, /en/) with full pages, where the language buttons become links. It is sturdier but triples the editing work.
Open questions for the owner
• Submission deadline and the exact way the checker opens the site (does it run JavaScript and click the buttons?).
• Which single public email or profile links to publish.
• How many projects and which subjects to list.
• Default language when no choice is saved: English (assumed here) or Kazakh.

## Output used
requirements, risks, file structure

## Problems found
an unneeded login page, vague acceptance criteria

## Changes made
[НАПИШИ, что ты изменила, и номер коммита]

## Verification sources
course brief, submission guide
