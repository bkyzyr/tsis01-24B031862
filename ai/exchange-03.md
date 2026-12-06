---
id: 3
date: 2026-12-06
tool: Claude
model: Sonnet 5.5
stage: testing
---
## Prompt summary
Gave the assistant my acceptance criteria and code and asked for a concrete test plan and DevTools snippets for automatic checks.

## Exact prompt
I built a static trilingual personal website (HTML, CSS, vanilla JavaScript). My requirements and code are below. Please write a test plan with at least 14 concrete tests I can run myself. Cover: language switching (kk, ru, en) including the html lang attribute, navigation and anchors, responsive layouts at 375, 768 and 1280 px, links, accessibility (keyboard use, alt text, contrast, Lighthouse), browser compatibility, error handling (a missing translation key, a 404 page), security (HTTPS, mixed content, secrets in the repository) and checks on the deployed site.
For each test give: an ID, the acceptance criterion it checks, exact steps, and the expected result.
Also give me short DevTools console snippets for these automatic checks: every image has alt text; <html lang> equals the selected language; there is no horizontal scroll at 375 px; no resource is loaded over http://.

Requirements and acceptance criteria:
id,type,parent,text,priority,iteration
FR-01,FR,,"Visitor can switch language between Kazakh, Russian and English on every main page",high,1
FR-02,FR,,"Home page shows the owner's name, a short introduction and the language selector",high,1
FR-03,FR,,"Education section shows KBTU, the major and the previous school",high,1
FR-04,FR,,Subjects section lists completed subjects with accurate short descriptions,medium,1
FR-05,FR,,"Activities section shows hobbies, achievements and extracurricular activities",medium,1
FR-06,FR,,"Projects section shows projects, with links only when they are safe to publish",medium,2
FR-07,FR,,Plans section describes future study and career plans,low,2
FR-08,FR,,"Contact section offers a contact method that does not expose a phone number or address, and a short privacy statement is visible",high,2
NFR-01,NFR,,Responsiveness: the page has no horizontal scrolling at 375 px width and stays usable up to 1280 px,high,1
NFR-02,NFR,,"Accessibility: semantic HTML, alt text on every image, visible keyboard focus, logical heading order",high,1
NFR-03,NFR,,"Privacy: no phone number, home address, grades, documents or private photos are published",high,1
NFR-04,NFR,,Security: the site and all its assets are served over HTTPS and no secrets are stored in the repository,high,2
NFR-05,NFR,,Performance: the home page and its assets weigh under 2 MB and show content in under 3 seconds on a normal connection,medium,2
NFR-06,NFR,,"Maintainability: all translations are in one file, and README and AGENTS describe how to run and change the site",medium,1
US-01,US,FR-01,As a visitor I want to read the site in Russian so that I understand it without translation,high,1
US-02,US,FR-01,As a visitor I want to read the site in Kazakh so that I can read it in my own language,high,1
US-03,US,FR-01,As an international visitor I want to read the site in English,high,1
US-04,US,FR-03,As a recruiter I want to see the student's university and major quickly,high,1
US-05,US,FR-08,As a visitor I want to contact the student without seeing a phone number or home address,high,2
US-06,US,NFR-01,As a phone user I want a menu and layout that fit a small screen,high,1
US-07,US,FR-06,As a visitor I want project links to open safely,medium,2
US-08,US,NFR-02,As a visitor who uses a screen reader I want every image to have a text description,high,1
AC-01,AC,US-01,"Given the home page, When I select RU, Then all text is Russian and the html lang attribute is ru",high,1
AC-02,AC,US-02,"Given the home page, When I select KK, Then all text is Kazakh and the html lang attribute is kk",high,1
AC-03,AC,US-03,"Given the home page, When I select EN, Then all text is English and the html lang attribute is en",high,1
AC-04,AC,US-04,"Given the education section, When I open it, Then KBTU, the major and the previous school are visible",high,1
AC-05,AC,US-05,"Given the contact and privacy sections, When I read them, Then I see only an email address or links and no phone number or home address",high,2
AC-06,AC,US-06,"Given a 375 px wide screen, When I scroll the whole page, Then there is no horizontal scrolling",high,1
AC-07,AC,US-06,"Given a 375 px wide screen, When I tap the menu button, Then the menu opens, its links work and the language buttons stay reachable",high,1
AC-08,AC,US-07,"Given the projects and contact sections, When I click a link, Then it opens over HTTPS and is not broken",medium,2
AC-09,AC,US-08,"Given any page, When I list all images, Then every image has a non-empty alt text",high,1


Code:
index.html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      name="description"
      content="Personal website of Kyzyr Balzhan, Information Systems student at KBTU: studies, hobbies, plans and contacts."
    />
    <title>Kyzyr Balzhan — Personal Website</title>
    <link
      rel="icon"
      href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%230d1f38'/%3E%3Ctext x='16' y='22' font-family='sans-serif' font-size='17' font-weight='700' fill='%23ffffff' text-anchor='middle'%3EK%3C/text%3E%3C/svg%3E"
    />
    <link rel="stylesheet" href="css/style.css" />
    <meta property="og:image" content="https://bolt.new/static/og_default.png">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:image" content="https://bolt.new/static/og_default.png">
  </head>
  <body>
    <a class="skip-link" href="#main" data-i18n="skip">Skip to main content</a>

    <header class="site-header">
      <div class="header-inner">
        <p class="brand" data-i18n="brand">Kyzyr Balzhan</p>

        <button
          class="menu-button"
          type="button"
          data-testid="menu"
          aria-expanded="false"
          aria-controls="site-nav"
          data-i18n-aria-label="menuLabel"
          aria-label="Open menu"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
            <path class="icon-menu" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>

        <nav id="site-nav" class="site-nav" aria-label="Site">
          <ul class="nav-list">
            <li><a href="#intro" data-i18n="nav.intro">Intro</a></li>
            <li><a href="#education" data-i18n="nav.education">Education</a></li>
            <li><a href="#subjects" data-i18n="nav.subjects">Subjects</a></li>
            <li><a href="#activities" data-i18n="nav.activities">Activities</a></li>
            <li><a href="#projects" data-i18n="nav.projects">Projects</a></li>
            <li><a href="#plans" data-i18n="nav.plans">Plans</a></li>
            <li><a href="#contact" data-i18n="nav.contact">Contact</a></li>
            <li><a href="#privacy" data-i18n="nav.privacy">Privacy</a></li>
          </ul>

          <div class="lang-switch" role="group" data-i18n-aria-label="langGroupLabel" aria-label="Language">
            <button type="button" data-testid="lang-kk" data-lang="kk" aria-pressed="false">KK</button>
            <button type="button" data-testid="lang-ru" data-lang="ru" aria-pressed="false">RU</button>
            <button type="button" data-testid="lang-en" data-lang="en" aria-pressed="false">EN</button>
          </div>
        </nav>
      </div>
    </header>

    <main id="main">
      <!-- Intro -->
      <section id="intro" class="intro" data-section="intro" aria-labelledby="intro-title">
        <div class="section-inner intro-grid">
          <div class="intro-text">
            <h1 id="intro-title">
              <span class="intro-greeting" data-i18n="intro.greeting">Hello, I am</span>
              <span data-i18n="intro.name">Kyzyr Balzhan</span>
            </h1>
            <p class="intro-lead" data-i18n="intro.text">
              I am a first-year Information Systems student at KBTU. I am a calm and friendly person, but energetic
              around people I feel comfortable with. I enjoy learning new things, dancing, and exploring my interests.
            </p>
          </div>
          <div class="avatar">
            <img
              id="profile-photo"
              src="assets/profile.jpg"
              width="240"
              height="240"
              data-i18n-alt="intro.imageAlt"
              alt="Portrait of Kyzyr Balzhan"
            />
            <!-- Shown only if assets/profile.jpg is not added yet -->
            <div class="avatar-fallback" hidden>
              <svg viewBox="0 0 24 24" width="96" height="96" aria-hidden="true" focusable="false">
                <circle cx="12" cy="8.5" r="3.5" />
                <path d="M4.5 20c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <!-- Education -->
      <section id="education" class="section" data-section="education" aria-labelledby="education-title">
        <div class="section-inner">
          <h2 id="education-title" data-i18n="education.title">Education</h2>
          <ol class="timeline">
            <li class="timeline-item">
              <div class="timeline-card">
                <h3 data-i18n="education.kbtuTitle">Kazakh-British Technical University (KBTU)</h3>
                <p class="timeline-meta" data-i18n="education.kbtuMeta">Information Systems, 3rd year</p>
                <p data-i18n="education.kbtuText">
                  Studying how software, data and people work together, and growing step by step as a developer.
                </p>
              </div>
            </li>
            <li class="timeline-item">
              <div class="timeline-card">
                <h3 data-i18n="education.schoolTitle">SITE</h3>
                <p class="timeline-meta" data-i18n="education.schoolMeta">My previous school</p>
                <p data-i18n="education.schoolText">
                  The place where my interest in learning and in technology first appeared.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <!-- Subjects -->
      <section id="subjects" class="section section-alt" data-section="subjects" aria-labelledby="subjects-title">
        <div class="section-inner">
          <h2 id="subjects-title" data-i18n="subjects.title">Completed subjects</h2>
          <ul class="subject-list">
            <li class="card">
              <h3 data-i18n="subjects.prog1Title">Programming Principles 1</h3>
              <p data-i18n="subjects.prog1Text">
                My first serious step into programming — the basics of writing code and thinking through a solution.
              </p>
            </li>
            <li class="card">
              <h3 data-i18n="subjects.webTitle">Web-development</h3>
              <p data-i18n="subjects.webText">
                Where I learned to build pages with HTML, CSS and JavaScript — this website is my practice from it.
              </p>
            </li>
            <li class="card">
              <h3 data-i18n="subjects.calcTitle">Calculus 1</h3>
              <p data-i18n="subjects.calcText">
                Mathematics that trains patience and precision more than anything else.
              </p>
            </li>
            <li class="card">
              <h3 data-i18n="subjects.ethicsTitle">Ethical design</h3>
              <p data-i18n="subjects.ethicsText">
                Learning to think about the people who use technology and to design responsibly.
              </p>
            </li>
            <li class="card">
              <h3 data-i18n="subjects.dbTitle">Databases</h3>
              <p data-i18n="subjects.dbText">
                How data is stored, organised and queried — SQL became a familiar tool.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <!-- Activities -->
      <section id="activities" class="section" data-section="activities" aria-labelledby="activities-title">
        <div class="section-inner">
          <h2 id="activities-title" data-i18n="activities.title">Activities and hobbies</h2>
          <div class="activity-grid">
            <div class="card activity-card">
              <svg class="activity-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M12 3c2 3.5 1 6-1 7.5M8.5 6.5C10 9 12 9.5 14 9M6 20c1-2.5 3.5-4 6-4s5 1.5 6 4" />
              </svg>
              <h3 data-i18n="activities.hobbiesTitle">Hobbies</h3>
              <ul class="hobby-list">
                <li data-i18n="activities.drawing">Drawing</li>
                <li data-i18n="activities.knitting">Knitting</li>
                <li data-i18n="activities.singing">Singing</li>
              </ul>
            </div>
            <div class="card activity-card">
              <svg class="activity-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <circle cx="12" cy="5" r="2" />
                <path d="M12 8v5m0 0-4 6m4-6 4 6M7 11l5-1.5L17 12" />
              </svg>
              <h3 data-i18n="activities.danceTitle">Dance classes</h3>
              <p data-i18n="activities.danceText">
                My extracurricular activity — dancing gives me energy and helps me relax.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Projects -->
      <section id="projects" class="section section-alt" data-section="projects" aria-labelledby="projects-title">
        <div class="section-inner">
          <h2 id="projects-title" data-i18n="projects.title">Projects</h2>
          <p class="projects-note" data-i18n="projects.text">
            This section is still in progress — I will publish my study projects here as they are completed.
          </p>
        </div>
      </section>

      <!-- Plans -->
      <section id="plans" class="section" data-section="plans" aria-labelledby="plans-title">
        <div class="section-inner">
          <h2 id="plans-title" data-i18n="plans.title">Future plans</h2>
          <div class="plan-grid">
            <div class="card plan-card">
              <svg class="activity-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
              </svg>
              <h3 data-i18n="plans.travelTitle">Travel all over the world</h3>
              <p data-i18n="plans.travelText">Seeing new countries, cultures and people with my own eyes.</p>
            </div>
            <div class="card plan-card">
              <svg class="activity-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M4 20V10m6 10V4m6 16v-7" />
              </svg>
              <h3 data-i18n="plans.careerTitle">Build a career</h3>
              <p data-i18n="plans.careerText">Growing in the field of information systems, one step at a time.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Contact -->
      <section id="contact" class="section section-alt" data-section="contact" aria-labelledby="contact-title">
        <div class="section-inner">
          <h2 id="contact-title" data-i18n="contact.title">Contact</h2>
          <p data-i18n="contact.text">Want to get in touch? Write me an email or find me on GitHub.</p>
          <ul class="contact-list">
            <li>
              <a class="contact-link" href="mailto:kyzyrbalzhan@gmail.com">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                <span>kyzyrbalzhan@gmail.com</span>
                <span class="visually-hidden" data-i18n="contact.emailLabel">Send me an email</span>
              </a>
            </li>
            <li>
              <a class="contact-link" href="https://github.com/bkyzyr" rel="noopener">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9 20.5c-4-1.5-3-4.5-4-6 1 0 2 .5 2.5 1.5 1 1.5 2.5 1 3 .5.2-.7.5-1.2 1-1.5-3-.5-4.5-2-4.5-4.2 0-1 .4-1.9 1-2.6-.3-.9-.2-1.8.2-2.6 1 0 2 .7 2.4 1.2a7 7 0 0 1 3.6 0c.4-.5 1.4-1.2 2.4-1.2.4.8.5 1.7.2 2.6.6.7 1 1.6 1 2.6 0 2.2-1.5 3.7-4.5 4.2.9.5 1.4 1.6 1.4 2.8v3" />
                </svg>
                <span>github.com/bkyzyr</span>
                <span class="visually-hidden" data-i18n="contact.githubLabel">My GitHub profile</span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <!-- Privacy -->
      <section id="privacy" class="section" data-section="privacy" aria-labelledby="privacy-title">
        <div class="section-inner">
          <h2 id="privacy-title" data-i18n="privacy.title">Privacy</h2>
          <p data-i18n="privacy.p1">
            This page publishes only a short introduction to me, my studies, hobbies and ways to contact me.
          </p>
          <p data-i18n="privacy.p2">No phone number, home address, grades or document details are shared here.</p>
          <p data-i18n="privacy.p3">
            The only thing stored in your browser is your chosen language, so the site opens in it next time.
          </p>
          <p data-i18n="privacy.p4">No cookies or analytics are used.</p>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <p data-i18n="footer.text">© 2026 Kyzyr Balzhan. Built by hand with HTML, CSS and JavaScript.</p>
    </footer>

    <script src="js/translations.js"></script>
    <script src="js/main.js"></script>
  </body>
</html>

css/style.css
/*
 * Styles for the personal website of Kyzyr Balzhan.
 * Theme: calm dark blue and white, one orange accent, rounded cards,
 * system sans-serif stack, timeline for education.
 */

/* ---------- Custom properties ---------- */
:root {
  --blue-950: #0a1826;
  --blue-900: #0d1f38;
  --blue-800: #13294b;
  --blue-700: #1b3a63;
  --blue-100: #dce7f5;
  --blue-050: #eef3fa;
  --white: #ffffff;
  --ink: #1c2b3a;
  --muted: #4b5d70;
  --accent: #e8720c;
  --accent-dark: #c25d05;
  --focus: #1b6fd8;

  --radius: 16px;
  --shadow: 0 10px 30px rgba(13, 31, 56, 0.08);

  --font-stack: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue",
    Arial, sans-serif;

  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.5rem;
  --space-6: 2rem;
  --space-7: 3rem;
}

/* ---------- Base ---------- */
* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: var(--font-stack);
  line-height: 1.5;
  color: var(--ink);
  background: var(--white);
}

h1,
h2,
h3 {
  line-height: 1.2;
  margin: 0 0 var(--space-4);
}

h1 {
  font-size: clamp(1.9rem, 4vw, 2.75rem);
  font-weight: 700;
}

h2 {
  font-size: clamp(1.4rem, 2.5vw, 1.8rem);
  font-weight: 700;
  color: var(--blue-900);
}

h3 {
  font-size: 1.05rem;
  font-weight: 600;
}

p {
  margin: 0 0 var(--space-4);
}

ul,
ol {
  margin: 0;
  padding: 0;
  list-style: none;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
}

a {
  color: var(--focus);
}

a:hover {
  color: var(--accent-dark);
}

/* Visible keyboard focus everywhere */
:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 2px;
  border-radius: 4px;
}

/* ---------- Accessibility helpers ---------- */
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

.skip-link {
  position: absolute;
  left: var(--space-4);
  top: -3rem;
  z-index: 100;
  padding: 0.6rem 1rem;
  background: var(--blue-900);
  color: var(--white);
  border-radius: 0 0 10px 10px;
  transition: top 0.2s ease;
}

.skip-link:focus {
  top: 0;
  color: var(--white);
}

/* ---------- Header ---------- */
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--blue-900);
  color: var(--white);
  box-shadow: 0 2px 12px rgba(10, 24, 38, 0.35);
}

.header-inner {
  max-width: 1080px;
  margin: 0 auto;
  padding: 0.75rem var(--space-4);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}

.brand {
  margin: 0;
  font-weight: 700;
  letter-spacing: 0.02em;
  white-space: nowrap;
}

.menu-button {
  display: none;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 10px;
  padding: 0.45rem;
  color: var(--white);
  cursor: pointer;
}

.menu-button svg {
  display: block;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
}

.site-nav {
  display: flex;
  align-items: center;
  gap: var(--space-5);
}

.nav-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem var(--space-4);
}

.nav-list a {
  color: var(--blue-100);
  text-decoration: none;
  font-size: 0.95rem;
  padding: 0.35rem 0.1rem;
  border-bottom: 2px solid transparent;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.nav-list a:hover,
.nav-list a:focus-visible {
  color: var(--white);
  border-bottom-color: var(--accent);
}

/* Language switch */
.lang-switch {
  display: flex;
  gap: 0.3rem;
}

.lang-switch button {
  font: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.45);
  background: transparent;
  color: var(--blue-100);
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.lang-switch button:hover {
  color: var(--white);
  border-color: var(--white);
}

.lang-switch button[aria-pressed="true"] {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--white);
}

/* ---------- Layout ---------- */
.section-inner {
  max-width: 1080px;
  margin: 0 auto;
  padding: var(--space-7) var(--space-4);
}

.section {
  background: var(--white);
}

.section-alt {
  background: var(--blue-050);
}

/* ---------- Intro ---------- */
.intro {
  background: linear-gradient(160deg, var(--blue-950), var(--blue-800));
  color: var(--white);
}

.intro .section-inner {
  padding-top: var(--space-7);
  padding-bottom: var(--space-7);
}

.intro-grid {
  display: grid;
  grid-template-columns: 1.7fr 1fr;
  gap: var(--space-6);
  align-items: center;
}

.intro h1 {
  color: var(--white);
}

.intro-greeting {
  display: block;
  font-size: 0.55em;
  font-weight: 500;
  color: var(--blue-100);
  margin-bottom: var(--space-2);
}

.intro-lead {
  font-size: 1.08rem;
  color: var(--blue-100);
  max-width: 34rem;
}

.avatar {
  justify-self: center;
}

.avatar img,
.avatar-fallback {
  width: 240px;
  height: 240px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid rgba(255, 255, 255, 0.25);
  box-shadow: 0 12px 32px rgba(10, 24, 38, 0.45);
}

.avatar-fallback[hidden] {
  display: none;
}

.avatar-fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--blue-700);
}

.avatar-fallback svg {
  fill: none;
  stroke: var(--blue-100);
  stroke-width: 1.6;
  stroke-linecap: round;
}

/* ---------- Cards ---------- */
.card {
  background: var(--white);
  border: 1px solid var(--blue-100);
  border-radius: var(--radius);
  padding: var(--space-5);
  box-shadow: var(--shadow);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 36px rgba(13, 31, 56, 0.14);
}

/* ---------- Education timeline ---------- */
.timeline {
  position: relative;
  margin-top: var(--space-5);
  padding-left: var(--space-6);
}

.timeline::before {
  content: "";
  position: absolute;
  left: 7px;
  top: 4px;
  bottom: 4px;
  width: 3px;
  border-radius: 3px;
  background: var(--blue-100);
}

.timeline-item {
  position: relative;
  margin-bottom: var(--space-5);
}

.timeline-item:last-child {
  margin-bottom: 0;
}

.timeline-item::before {
  content: "";
  position: absolute;
  left: calc(-1 * var(--space-6) + 1px);
  top: 6px;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: var(--accent);
  border: 3px solid var(--white);
  box-shadow: 0 0 0 2px var(--accent);
}

.timeline-card {
  background: var(--white);
  border: 1px solid var(--blue-100);
  border-left: 5px solid var(--blue-700);
  border-radius: var(--radius);
  padding: var(--space-5);
  box-shadow: var(--shadow);
}

.timeline-meta {
  color: var(--muted);
  font-size: 0.95rem;
  margin-bottom: var(--space-3);
}

/* ---------- Subjects ---------- */
.subject-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--space-4);
  margin-top: var(--space-5);
}

/* ---------- Activities ---------- */
.activity-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--space-4);
  margin-top: var(--space-5);
}

.activity-card svg {
  width: 40px;
  height: 40px;
  fill: none;
  stroke: var(--accent);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  margin-bottom: var(--space-3);
}

.hobby-list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.hobby-list li {
  background: var(--blue-050);
  color: var(--blue-900);
  border: 1px solid var(--blue-100);
  border-radius: 999px;
  padding: 0.3rem 0.85rem;
  font-size: 0.92rem;
  font-weight: 500;
}

/* ---------- Projects ---------- */
.projects-note {
  margin-top: var(--space-4);
  color: var(--muted);
  font-style: italic;
}

/* ---------- Plans ---------- */
.plan-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--space-4);
  margin-top: var(--space-5);
}

.plan-card svg {
  width: 40px;
  height: 40px;
  fill: none;
  stroke: var(--accent);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  margin-bottom: var(--space-3);
}

/* ---------- Contact ---------- */
.contact-list {
  display: grid;
  gap: var(--space-3);
  margin-top: var(--space-5);
  max-width: 26rem;
}

.contact-link {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  background: var(--white);
  border: 1px solid var(--blue-100);
  border-radius: var(--radius);
  text-decoration: none;
  font-weight: 500;
  color: var(--ink);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.contact-link:hover {
  transform: translateY(-2px);
  border-color: var(--accent);
  box-shadow: var(--shadow);
  color: var(--ink);
}

.contact-link svg {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  fill: none;
  stroke: var(--accent);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* ---------- Footer ---------- */
.site-footer {
  background: var(--blue-950);
  color: var(--blue-100);
  text-align: center;
}

.site-footer p {
  margin: 0;
  padding: var(--space-5) var(--space-4);
  font-size: 0.92rem;
}

/* ---------- Fade-in on scroll ---------- */
@media (prefers-reduced-motion: no-preference) {
  .card,
  .timeline-item,
  .intro-text,
  .avatar {
    opacity: 0;
    transform: translateY(18px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }

  .card.visible,
  .timeline-item.visible,
  .intro-text.visible,
  .avatar.visible {
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  .card,
  .contact-link,
  .nav-list a,
  .lang-switch button,
  .skip-link {
    transition: none;
  }
}

/* ---------- Responsive ---------- */
@media (max-width: 768px) {
  .menu-button {
    display: block;
  }

  .site-nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: var(--space-4);
    background: var(--blue-900);
    padding: var(--space-4);
    border-top: 1px solid rgba(255, 255, 255, 0.15);
  }

  .site-nav.open {
    display: flex;
  }

  .nav-list {
    flex-direction: column;
    gap: var(--space-2);
  }

  .nav-list a {
    display: block;
    padding: 0.5rem 0;
    font-size: 1rem;
  }

  .lang-switch {
    justify-content: flex-start;
  }

  .intro-grid {
    grid-template-columns: 1fr;
  }

  .avatar {
    order: -1;
    justify-self: flex-start;
  }

  .avatar img,
  .avatar-fallback {
    width: 180px;
    height: 180px;
  }

  .section-inner {
    padding-top: var(--space-6);
    padding-bottom: var(--space-6);
  }
}

js/translations.js
/*
 * All interface texts for the three languages of the site.
 * Every language object has the same keys; if a key is missing,
 * the English value is used as a fallback (see js/main.js).
 */
const TRANSLATIONS = {
  en: {
    brand: "Kyzyr Balzhan",
    skip: "Skip to main content",
    menuLabel: "Menu",
    langGroupLabel: "Language",
    title: "Kyzyr Balzhan — Personal Website",
    metaDescription:
      "Personal website of Kyzyr Balzhan, Information Systems student at KBTU: studies, hobbies, plans and contacts.",
    nav: {
      intro: "Intro",
      education: "Education",
      subjects: "Subjects",
      activities: "Activities",
      projects: "Projects",
      plans: "Plans",
      contact: "Contact",
      privacy: "Privacy",
    },
    intro: {
      greeting: "Hello, I am",
      name: "Kyzyr Balzhan",
      text: "I am a first-year Information Systems student at KBTU. I am a calm and friendly person, but energetic around people I feel comfortable with. I enjoy learning new things, dancing, and exploring my interests.",
      imageAlt: "Portrait of Kyzyr Balzhan",
    },
    education: {
      title: "Education",
      kbtuTitle: "Kazakh-British Technical University (KBTU)",
      kbtuMeta: "Information Systems, 3rd year",
      kbtuText:
        "Studying how software, data and people work together, and growing step by step as a developer.",
      schoolTitle: "SITE",
      schoolMeta: "My previous school",
      schoolText: "The place where my interest in learning and in technology first appeared.",
    },
    subjects: {
      title: "Completed subjects",
      prog1Title: "Programming Principles 1",
      prog1Text:
        "My first serious step into programming — the basics of writing code and thinking through a solution.",
      webTitle: "Web-development",
      webText:
        "Where I learned to build pages with HTML, CSS and JavaScript — this website is my practice from it.",
      calcTitle: "Calculus 1",
      calcText: "Mathematics that trains patience and precision more than anything else.",
      ethicsTitle: "Ethical design",
      ethicsText: "Learning to think about the people who use technology and to design responsibly.",
      dbTitle: "Databases",
      dbText: "How data is stored, organised and queried — SQL became a familiar tool.",
    },
    activities: {
      title: "Activities and hobbies",
      hobbiesTitle: "Hobbies",
      drawing: "Drawing",
      knitting: "Knitting",
      singing: "Singing",
      danceTitle: "Dance classes",
      danceText: "My extracurricular activity — dancing gives me energy and helps me relax.",
    },
    projects: {
      title: "Projects",
      text: "This section is still in progress — I will publish my study projects here as they are completed.",
    },
    plans: {
      title: "Future plans",
      travelTitle: "Travel all over the world",
      travelText: "Seeing new countries, cultures and people with my own eyes.",
      careerTitle: "Build a career",
      careerText: "Growing in the field of information systems, one step at a time.",
    },
    contact: {
      title: "Contact",
      text: "Want to get in touch? Write me an email or find me on GitHub.",
      emailLabel: "Send me an email",
      githubLabel: "My GitHub profile",
    },
    privacy: {
      title: "Privacy",
      p1: "This page publishes only a short introduction to me, my studies, hobbies and ways to contact me.",
      p2: "No phone number, home address, grades or document details are shared here.",
      p3: "The only thing stored in your browser is your chosen language, so the site opens in it next time.",
      p4: "No cookies or analytics are used.",
    },
    footer: {
      text: "© 2026 Kyzyr Balzhan. Built by hand with HTML, CSS and JavaScript.",
    },
  },

  kk: {
    brand: "Kyzyr Balzhan",
    skip: "Негізгі мазмұнға өту",
    menuLabel: "Мәзір",
    langGroupLabel: "Тіл",
    title: "Kyzyr Balzhan — Жеке сайт",
    metaDescription:
      "Kyzyr Balzhanның жеке сайты: ҚБТУ-дағы оқуы, хоббиі, жоспарлары мен байланыс тәсілдері.",
    nav: {
      intro: "Таныстыру",
      education: "Білім",
      subjects: "Пәндер",
      activities: "Сабақтан тыс",
      projects: "Жобалар",
      plans: "Жоспарлар",
      contact: "Байланыс",
      privacy: "Құпиялық",
    },
    intro: {
      greeting: "Сәлеметсіз бе, мен —",
      name: "Kyzyr Balzhan",
      text: "Мен ҚБТУ-да «Ақпараттық жүйелер» мамандығының бірінші курсында оқимын. Мен тыныш әрі тату адаммын, ал өзіме жақын адамдар арасында қуаттанып кетемін. Жаңа нәрселерді үйренуді, билеуді және өз қызығушылықтарымды зерттеуді жақсы көремін.",
      imageAlt: "Kyzyr Balzhanның портреті",
    },
    education: {
      title: "Білім",
      kbtuTitle: "Қазақ-Британ техникалық университеті (ҚБТУ)",
      kbtuMeta: "Ақпараттық жүйелер, 3-курс",
      kbtuText:
        "Бағдарламалардың, деректердің және адамдардың қалай бірге жұмыс істейтінін зерттеймін және әзірлеуші ретінде қадам басымен өсіп келемін.",
      schoolTitle: "SITE",
      schoolMeta: "Менің бұрынғы мектебім",
      schoolText: "Оқуға және технологияға деген қызығушылығым алғаш оянған орын.",
    },
    subjects: {
      title: "Аяқталған пәндер",
      prog1Title: "Бағдарламалау принциптері 1",
      prog1Text:
        "Бағдарламалауға алғашқы маңызды қадамым — код жазу мен шешім ойластырудың негіздері.",
      webTitle: "Веб-әзірлеу",
      webText:
        "HTML, CSS және JavaScript көмегімен беттер жасауды үйренген пәнім — бұл сайт сол пәннің тәжіриберім.",
      calcTitle: "Математикалық анализ 1",
      calcText: "Барлығынан гөрі сабыр мен дәлдікті жаттықтыратын математика.",
      ethicsTitle: "Этикалық дизайн",
      ethicsText:
        "Технологияны пайдаланатын адамдар туралы ойлап, жауапкершілікпен жобалауды үйретеді.",
      dbTitle: "Деректер қоры",
      dbText: "Деректердің қалай сақталатынын, реттелетінін және сұралатынын — SQL таныс құралға айналды.",
    },
    activities: {
      title: "Сабақтан тыс және хобби",
      hobbiesTitle: "Хобби",
      drawing: "Сурет салу",
      knitting: "Тоқу",
      singing: "Ән айту",
      danceTitle: "Би үйірмелері",
      danceText: "Менің қосымша іс-әрекетім — би маған қуат береді және демалдырады.",
    },
    projects: {
      title: "Жобалар",
      text: "Бұл бөлім әзірге дайындалып жатыр — оқу жобаларым аяқталғанда осында жарияланады.",
    },
    plans: {
      title: "Болашақ жоспарлар",
      travelTitle: "Бүкіл әлемді аралау",
      travelText: "Жаңа елдерді, мәдениеттер мен адамдарды өз көзіммен көру.",
      careerTitle: "Мансап құру",
      careerText: "Ақпараттық жүйелер саласында қадам басымен өсу.",
    },
    contact: {
      title: "Байланыс",
      text: "Байланысқа шыққыңыз келе ме? Маған хат жазыңыз немесе GitHub-та табыңыз.",
      emailLabel: "Маған хат жазыңыз",
      githubLabel: "Менің GitHub профилім",
    },
    privacy: {
      title: "Құпиялық",
      p1: "Бұл бетте мен туралы қысқаша таныстыру, оқуым, хоббиім және байланыс жолдарым ғана жарияланады.",
      p2: "Мұнда телефон нөмірі, үй мекенжайы, бағалар немесе құжат деректері жарияланбайды.",
      p3: "Сіздің браузеріңізде тек таңдалған тіл ғана сақталады — сайт келесі жолы сол тілде ашылады.",
      p4: "Cookie немесе аналитика қолданылмайды.",
    },
    footer: {
      text: "© 2026 Kyzyr Balzhan. Қолмен жасалған: HTML, CSS және JavaScript.",
    },
  },

  ru: {
    brand: "Kyzyr Balzhan",
    skip: "Перейти к основному содержанию",
    menuLabel: "Меню",
    langGroupLabel: "Язык",
    title: "Kyzyr Balzhan — Личный сайт",
    metaDescription:
      "Личный сайт Кызыр Балжан, студента специальности «Информационные системы» в KBTU: учёба, увлечения, планы и контакты.",
    nav: {
      intro: "О себе",
      education: "Образование",
      subjects: "Предметы",
      activities: "Занятия",
      projects: "Проекты",
      plans: "Планы",
      contact: "Контакты",
      privacy: "Приватность",
    },
    intro: {
      greeting: "Привет, я —",
      name: "Kyzyr Balzhan",
      text: "Я учусь на первом курсе KBTU по специальности «Информационные системы». Я человек спокойный и дружелюбный, но рядом с близкими людьми во мне появляется энергия. Мне нравится узнавать новое, танцевать и исследовать свои интересы.",
      imageAlt: "Портрет Кызыр Балжан",
    },
    education: {
      title: "Образование",
      kbtuTitle: "Казахстанско-Британский технический университет (KBTU)",
      kbtuMeta: "Информационные системы, 3-й курс",
      kbtuText:
        "Изучаю, как работают вместе программы, данные и люди, и шаг за шагом расту как разработчик.",
      schoolTitle: "SITE",
      schoolMeta: "Моя прежняя школа",
      schoolText: "Место, где впервые проснулся мой интерес к учёбе и технологиям.",
    },
    subjects: {
      title: "Завершённые предметы",
      prog1Title: "Принципы программирования 1",
      prog1Text:
        "Мой первый серьёзный шаг в программирование — основы написания кода и продумывания решения.",
      webTitle: "Веб-разработка",
      webText:
        "Здесь я научился собирать страницы на HTML, CSS и JavaScript — этот сайт и есть моя практика из него.",
      calcTitle: "Математический анализ 1",
      calcText: "Математика, которая тренирует терпение и точность больше всего остального.",
      ethicsTitle: "Этичный дизайн",
      ethicsText: "Учусь думать о людях, которые пользуются технологиями, и проектировать ответственно.",
      dbTitle: "Базы данных",
      dbText: "Как данные хранятся, организуются и запрашиваются — SQL стал знакомым инструментом.",
    },
    activities: {
      title: "Занятия и хобби",
      hobbiesTitle: "Хобби",
      drawing: "Рисование",
      knitting: "Вязание",
      singing: "Пение",
      danceTitle: "Танцевальные занятия",
      danceText: "Моё занятие вне учёбы — танцы дают мне энергию и помогают расслабиться.",
    },
    projects: {
      title: "Проекты",
      text: "Этот раздел пока в работе — здесь появятся мои учебные проекты по мере их завершения.",
    },
    plans: {
      title: "Планы на будущее",
      travelTitle: "Побывать во всём мире",
      travelText: "Увидеть новые страны, культуры и людей своими глазами.",
      careerTitle: "Построить карьеру",
      careerText: "Расти в сфере информационных систем, шаг за шагом.",
    },
    contact: {
      title: "Контакты",
      text: "Хотите связаться? Напишите мне на почту или найдите на GitHub.",
      emailLabel: "Написать мне письмо",
      githubLabel: "Мой профиль на GitHub",
    },
    privacy: {
      title: "Приватность",
      p1: "На этой странице публикуется только краткий рассказ обо мне: учёба, хобби и способы связи.",
      p2: "Здесь не публикуются номер телефона, домашний адрес, оценки или данные документов.",
      p3: "Единственное, что хранится в вашем браузере, — выбранный язык, чтобы сайт в следующий раз открылся на нём.",
      p4: "Cookie и аналитика не используются.",
    },
    footer: {
      text: "© 2026 Kyzyr Balzhan. Сделано вручную на HTML, CSS и JavaScript.",
    },
  },
};

js/main.js
/*
 * Site behavior:
 * 1. Language switching (kk / ru / en) with localStorage memory and English fallback.
 * 2. Mobile menu open/close.
 * 3. Fade-in on scroll, disabled when the user prefers reduced motion.
 */
(function () {
  "use strict";

  var LANGUAGES = ["kk", "ru", "en"];
  var DEFAULT_LANG = "en";
  var STORAGE_KEY = "site-lang";

  /* ---------- Language ---------- */

  /** Read the chosen language from localStorage, safely. */
  function getStoredLanguage() {
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      return LANGUAGES.indexOf(stored) !== -1 ? stored : null;
    } catch (error) {
      return null;
    }
  }

  /** Remember the chosen language; storage may be unavailable (private mode). */
  function storeLanguage(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* Ignore: the site still works, the choice is just not remembered. */
    }
  }

  /**
   * Look up a key like "education.title" in a language object.
   * Falls back to English when the key is missing.
   */
  function translate(lang, key) {
    var parts = key.split(".");
    var value = TRANSLATIONS[lang];
    for (var i = 0; i < parts.length; i += 1) {
      if (value == null) break;
      value = value[parts[i]];
    }
    if (typeof value === "string") return value;
    if (lang !== DEFAULT_LANG) return translate(DEFAULT_LANG, key);
    return null;
  }

  /** Apply one language to every element with data-i18n / data-i18n-alt. */
  function applyLanguage(lang) {
    var dict = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];

    document.documentElement.setAttribute("lang", lang);
    document.title = dict.title || document.title;

    var description = document.querySelector('meta[name="description"]');
    if (description && dict.metaDescription) {
      description.setAttribute("content", dict.metaDescription);
    }

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i += 1) {
      var text = translate(lang, nodes[i].getAttribute("data-i18n"));
      if (text !== null) nodes[i].textContent = text;
    }

    var altNodes = document.querySelectorAll("[data-i18n-alt]");
    for (var j = 0; j < altNodes.length; j += 1) {
      var alt = translate(lang, altNodes[j].getAttribute("data-i18n-alt"));
      if (alt !== null) altNodes[j].setAttribute("alt", alt);
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria-label]");
    for (var k = 0; k < ariaNodes.length; k += 1) {
      var label = translate(lang, ariaNodes[k].getAttribute("data-i18n-aria-label"));
      if (label !== null) ariaNodes[k].setAttribute("aria-label", label);
    }

    var buttons = document.querySelectorAll(".lang-switch [data-lang]");
    for (var m = 0; m < buttons.length; m += 1) {
      buttons[m].setAttribute(
        "aria-pressed",
        buttons[m].getAttribute("data-lang") === lang ? "true" : "false"
      );
    }
  }

  function setupLanguageSwitcher() {
    var buttons = document.querySelectorAll(".lang-switch [data-lang]");
    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].addEventListener("click", function (event) {
        var lang = event.currentTarget.getAttribute("data-lang");
        applyLanguage(lang);
        storeLanguage(lang);
      });
    }
  }

  /* ---------- Mobile menu ---------- */

  function setupMenu() {
    var button = document.querySelector(".menu-button");
    var nav = document.getElementById("site-nav");
    if (!button || !nav) return;

    function setOpen(open) {
      button.setAttribute("aria-expanded", open ? "true" : "false");
      nav.classList.toggle("open", open);
    }

    button.addEventListener("click", function () {
      setOpen(button.getAttribute("aria-expanded") !== "true");
    });

    // Close the menu after choosing a section or a language.
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a") || event.target.closest(".lang-switch")) {
        setOpen(false);
      }
    });

    // Reset the state when the layout leaves the mobile breakpoint.
    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) setOpen(false);
    });
  }

  /* ---------- Fade-in on scroll ---------- */

  function setupReveal() {
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    var items = document.querySelectorAll(".card, .timeline-item, .intro-text, .avatar");
    if (reduceMotion.matches || !("IntersectionObserver" in window)) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  /* ---------- Profile photo placeholder ---------- */

  /** Show the drawn placeholder until assets/profile.jpg exists. */
  function setupProfilePhoto() {
    var img = document.getElementById("profile-photo");
    var fallback = document.querySelector(".avatar-fallback");
    if (!img || !fallback) return;

    function check() {
      if (img.complete && img.naturalWidth > 0) {
        fallback.hidden = true;
        img.style.display = "";
      } else {
        fallback.hidden = false;
        img.style.display = "none";
      }
    }

    img.addEventListener("error", check);
    check();
  }

  /* ---------- Init ---------- */

  applyLanguage(getStoredLanguage() || DEFAULT_LANG);
  setupLanguageSwitcher();
  setupMenu();
  setupReveal();
  setupProfilePhoto();
})();

## Complete response
I'll build this as a test-plan doc: 26 tests, console snippets, and a short list of problems I spotted in your code. Starting with the outline.

Outline is up; filling section 1 (setup and conventions) now.

Section 2: language and content tests.

Section 3: navigation and responsive tests.

Section 4: links, privacy and accessibility tests.

Section 5: compatibility, errors, security, deployed site and performance.

Section 6: the console snippets.

Last section: coverage and the issues to expect.

[Test Plan: Personal Website (TSIS #01)](https://claude.ai/artifact/Y5bVuN3HuSyxGasRm1Moh2) is ready. Read it over, edit inline, or comment and I'll revise.

I haven't run any of the 26 tests or snippets. From reading your code, the seven problems I'd expect them to catch are listed at the end of the doc.

## Complete response (the file in the response)
Test Plan: Personal Website (TSIS #01)
6 дек. 2026 г. · @iykyk
1. Setup and conventions
Twenty-six tests cover every acceptance criterion (AC-01 to AC-09) and every non-functional requirement; run them top to bottom and mark each Pass, Fail or N/A.
• Targets: run T-01 to T-19 on a local copy (serve the folder with a simple local server such as the VS Code Live Server extension). Run T-20 to T-26 on the deployed address, written here as <SITE>, and repeat T-01 to T-03, T-09 and T-10 there once.
• Fresh state: use an Incognito window. With no saved choice the site opens in English.
• Phone widths: in Chrome DevTools press Ctrl+Shift+M (Cmd+Shift+M on Mac), choose Responsive, type the width, and reload after every change.
• Console snippets: copy them from section 6. Chrome asks you to type allow pasting the first time.
• Allowed Latin text in every language: Kyzyr Balzhan, KBTU, SITE, GitHub, SQL, HTML, CSS, JavaScript and the email address. All other visible text must be in the selected language.
• Evidence: take a screenshot of every failure and note the browser, width and language.
2. Language and content tests
T-01 · Switch to Russian. Checks AC-01 (US-01, FR-01).
1.  Open the home page in a new Incognito window at 1280 px. Confirm the text is English and <html lang="en"> in the Elements panel.
2.  Click the RU button (data-testid lang-ru).
3.  Scroll through all eight sections, then run snippet S-2.
4.  In the Elements panel read the <title> and the description meta tag.
Expected: all visible text is Russian (except the allowed Latin names); html lang is ru and S-2 prints PASS; the RU button is highlighted and has aria-pressed true; the tab title is Kyzyr Balzhan — Личный сайт; the description meta tag is Russian; the image alt is Russian.
T-02 · Switch to Kazakh. Checks AC-02 (US-02, FR-01).
1.  Start from a fresh Incognito window and click the KK button (lang-kk).
2.  Scroll through all eight sections and run S-2.
3.  Look for the letters ә ғ қ ң ө ұ ү һ і in the text.
Expected: all text is Kazakh; html lang is kk; title is Kyzyr Balzhan — Жеке сайт; the special letters show as letters, not empty boxes; the KK button is highlighted.
T-03 · Switch to English. Checks AC-03 (US-03, FR-01).
1.  Click KK, then click EN.
2.  Scroll through all sections and run S-2.
3.  Compare with a fresh Incognito page that was never switched.
Expected: the page is identical to the fresh English page; html lang is en; no Kazakh or Russian text remains anywhere, including the title and the image alt.
T-04 · Remembered language and storage problems. Checks FR-01 (privacy statement: the language is stored).
1.  Click KK and reload. Open DevTools, Application, Local Storage: look for site-lang.
2.  In the Console run localStorage.setItem('site-lang', 'xx') and reload.
3.  Open a new Incognito window. In the Console run Storage.prototype.setItem = () => { throw new Error('blocked'); } and click RU. Then reload.
Expected: step 1 opens in Kazakh with site-lang = kk; step 2 ignores the unknown value and opens in English with no console error; step 3 still switches to Russian with no uncaught error, and after the reload the page is English again.
T-05 · Translation keys complete and easy to maintain. Checks NFR-06.
1.  Run snippet S-6 in the Console.
2.  Open js/translations.js and confirm it is the only file with page texts.
3.  Follow the README to run the site, then change one Kazakh sentence in js/translations.js and reload.
Expected: S-6 prints PASS for kk, ru and for keys used in the HTML; the README and AGENTS explain how to run and change the site; the edited sentence appears after a reload.
T-06 · Education content and consistency. Checks AC-04 (US-04, FR-03).
1.  In each language click Education in the menu.
2.  Read both cards.
3.  Compare the study year with the intro text and the Subjects section.
Expected: one card names KBTU (ҚБТУ in Kazakh) and the major Information Systems, the other names the previous school SITE; no grades appear; the study year is the same everywhere. The code currently says "first-year" in the intro and "3rd year" in the education card, so this test is expected to fail until you decide which is correct.
3. Navigation and responsive tests
T-07 · Required markers and page head. Checks FR-01 to FR-08 structure and the checker rules.
1.  Open the page and run snippet S-5.
2.  Switch to KK, then RU, and run S-5 after each switch.
Expected: S-5 prints PASS three times in every language: the eight data-section values in the right order, the three language buttons, and charset, viewport and a title.
T-08 · Desktop navigation and anchors (1280 px). Checks FR-02 and US-04 (finding content quickly).
1.  Click each of the eight menu links in order, from Intro to Privacy.
2.  After each click check the address bar (#intro, #education, and so on) and whether the section heading is fully visible under the sticky header.
3.  Press the browser Back button twice.
4.  Repeat steps 1 and 2 in Russian.
Expected: the hash matches the link; the page scrolls to the right section; the heading is not hidden behind the header (likely to fail, see section 7); Back returns to the previous anchor; the Russian labels do not overlap; no console errors.
T-09 · No horizontal scroll at 375 px. Checks AC-06 (US-06, NFR-01).
1.  Set the DevTools width to 375 and reload.
2.  For each language (KK, RU, EN) scroll from top to bottom and run snippet S-3.
3.  Try to drag the page sideways with touch emulation.
Expected: S-3 prints PASS in all three languages; no horizontal scrollbar; long Kazakh and Russian words wrap inside their cards; the photo sits above the intro text and is not cut off.
T-10 · Mobile menu. Checks AC-07 (US-06).
1.  At 375 px confirm the menu button (data-testid="menu") is visible and the links are hidden.
2.  Tap the menu button.
3.  Tap Education.
4.  Open the menu again and tap RU.
5.  With the keyboard: Tab to the menu button and press Enter, then Space.
6.  Open the menu, then widen the window to 900 px.
Expected: step 2 shows eight links plus KK, RU, EN and sets aria-expanded to true; step 3 scrolls to Education and closes the menu; step 4 changes the language and closes the menu; step 5 toggles the menu each time; step 6 shows the normal inline menu, not a stuck open panel.
T-11 · 768 px and in-between widths. Checks NFR-01.
1.  At 768 px: check the menu button, the intro layout and the card columns.
2.  Switch to RU (longest labels). At 769, 800, 900 and 1024 px look at the header and run S-3 each time (ignore the warning about 375 px).
Expected: at 768 px the menu button shows, the intro is one column and cards sit in about two columns; at every other width the brand, eight links and three language buttons fit or wrap neatly, S-3 prints PASS and nothing overlaps.
T-12 · Desktop layout (1280 px). Checks NFR-01.
1.  Set the width to 1280 and reload.
2.  Look at each section, then hover over a card.
Expected: content is centred in a column about 1080 px wide; the intro has text on the left and the photo on the right; the menu button is hidden; the language buttons are visible in the header; cards lift slightly on hover; no console errors.
4. Links, privacy and accessibility tests
T-13 · Links. Checks AC-08 (US-07, FR-06, FR-08).
1.  In the Console run [...document.links].map(a => a.href).
2.  Click the email link.
3.  Click the GitHub link.
4.  In the Elements panel confirm the GitHub link has rel="noopener" and that the visible text matches its address.
5.  Look at the Projects section.
Expected: eight # anchors, one mailto:kyzyrbalzhan@gmail.com and one https://github.com/bkyzyr; the email opens a draft to the correct address; the GitHub page loads over HTTPS and is your own profile; the Projects section has no links yet, so repeat steps 3 and 4 for each link you add later.
T-14 · Privacy scan. Checks AC-05 (US-05, FR-08, NFR-03).
1.  In each language read the Contact and Privacy sections.
2.  In the Console run document.body.innerText.match(/\+?\d[\d\s().-]{8,}\d/g).
3.  Press Ctrl+F and search for phone, address, grade (and телефон, адрес, оцен, телефон нөмірі, мекенжай, баға in the other languages).
4.  Open view-source (Ctrl+U) and search for <!-- and +7.
5.  Download assets/profile.jpg and open its properties or run exiftool profile.jpg.
6.  In the repository run git ls-files and look for scans, PDFs or documents.
Expected: only an email address and a GitHub link are given as contact; step 2 prints null; the words from step 3 appear only inside the privacy statement; the HTML comments are only section labels; the photo has no GPS position, no device owner name and shows nothing private; no personal documents are tracked in the repository.
T-15 · Keyboard use. Checks NFR-02.
1.  Reload, press Tab once and press Enter on the skip link.
2.  Reload and Tab through the whole page at 1280 px.
3.  On KK press Enter, then on RU press Space.
4.  At 375 px Tab to the menu button, open the menu and Tab through it.
Expected: the skip link appears on focus and moves focus past the header; the order is skip link, eight links, KK, RU, EN, email, GitHub; every focused item has a visible blue outline; both Enter and Space switch the language and update aria-pressed; there is no keyboard trap. After a language is chosen in the open mobile menu the menu closes and focus is lost, which is a minor issue to note.
T-16 · Alt text, headings and landmarks. Checks AC-09 (US-08, NFR-02).
1.  In each language run snippet S-1.
2.  In the Elements panel compare the alt text between languages.
3.  Rename assets/profile.jpg temporarily, reload and run S-1 again.
4.  Run [...document.querySelectorAll('h1,h2,h3')].map(h => h.tagName + ' ' + h.textContent.trim()).
5.  Run document.querySelectorAll('header,nav,main,footer').length.
Expected: S-1 prints PASS with one image whose alt is non-empty and translated; with the file missing the drawn placeholder shows, there is no broken-image icon and S-1 still prints PASS; exactly one h1, seven h2 (Education to Privacy) and no skipped level; step 5 prints 4. Rename the photo back.
T-17 · Colour contrast. Checks NFR-02.
1.  In DevTools right-click each item below, choose Inspect, and click the colour swatch to read the contrast ratio: the selected language button, an unselected language button, a menu link, the italic Projects note, a card paragraph, the footer text.
2.  Hover over a body link and read the hover colour the same way.
Expected: at least 4.5:1 for normal text (3:1 only for text of 24 px or more, or 18.66 px and bold). Watch the selected language button, white on orange: by my estimate it is about 3:1, so it probably fails.
T-18 · Lighthouse. Checks NFR-02 and NFR-05.
1.  Open the deployed site in Incognito with extensions off.
2.  DevTools, Lighthouse, device Mobile, all four categories, Analyze page load.
3.  Repeat with device Desktop.
4.  Save both reports.
Expected: Accessibility, Best Practices and SEO are 90 or higher (aim for 100) and Performance is 90 or higher; every failed audit names its element, and each one is either fixed or explained in your notes. Lighthouse covers only part of accessibility, so T-15 to T-17 stay necessary.
T-19 · Scroll animation without JavaScript and with reduced motion. Checks NFR-02 and FR-02.
1.  Scroll slowly from the top to the bottom, then run document.querySelectorAll('.card:not(.visible), .timeline-item:not(.visible)').length.
2.  Press Ctrl+Shift+P, run Disable JavaScript, and reload.
3.  Enable JavaScript again. In DevTools Rendering set Emulate CSS media feature prefers-reduced-motion to reduce, and reload.
Expected: step 1 prints 0 and each card faded in once; in step 2 the page text is still readable (the HTML already contains English); in step 3 everything is visible at once with no animation. Step 2 is expected to fail with the current CSS (see section 7).
5. Compatibility, error handling, security, deployed site and performance
T-20 · Browser compatibility. Checks FR-01, AC-07 and NFR-01.
1.  In each browser in the table below open the deployed site.
2.  Click KK, RU, EN and run S-2 after each click.
3.  Reload and confirm the language is remembered.
4.  On a phone (real device or an emulator service) open and close the menu and tap the links.
5.  Check the Kazakh letters, sticky header, scroll animation and focus outline.
Expected: the same behaviour everywhere: language switches, html lang changes, menu works, no console errors. Fill the table with Pass or Fail.
Browser
Version
Language switch
Mobile menu
Notes
Chrome (desktop)


n/a

Firefox (desktop)


n/a

Edge (desktop)


n/a

Safari (macOS or iPhone)




Chrome on Android




T-21 · Missing translation key. Checks the fallback rule in js/main.js (error handling).
1.  In an Incognito window run delete TRANSLATIONS.kk.subjects.dbText in the Console.
2.  Click KK and scroll to the Databases card.
3.  Reload, run delete TRANSLATIONS.kk.nav and click KK again.
Expected: the Databases card shows the English sentence while the rest of the page is Kazakh; in step 3 the menu shows English labels and the page keeps working; the Console shows no error either time. Reload the page to restore the texts.
T-22 · 404 page. Checks error handling on the deployed site.
1.  Open https://<SITE>/no-such-page.html.
2.  In DevTools, Network, select the document request and read its status.
Expected: the status is 404 (not 200) and the visitor can get back to the home page. No 404.html is in the files you sent, so you will probably see the host's default page; either accept that and write it in your notes, or add a simple 404 page with a link home and repeat the test.
T-23 · HTTPS redirect and certificate. Checks NFR-04.
1.  Open http://<SITE>/ in the address bar, or run curl -I http://<SITE>/.
2.  In Network (Preserve log on) read the first status and the final address.
3.  Click the padlock and open the certificate details.
4.  Repeat with http://<SITE>/index.html and with the www. version if it exists.
Expected: the first response is 301 or 302 with a Location starting with https://; the final address is HTTPS with a padlock; the certificate is valid for your domain and not close to expiry. No .htaccess was in the files you sent: if there is no redirect, enable the host's HTTPS-forcing option or add a redirect rule and repeat.
T-24 · Mixed content and third-party resources. Checks NFR-04.
1.  Open the deployed site in Incognito with the Console open and reload.
2.  Run snippet S-4.
3.  In Network right-click the column header and enable Domain.
4.  View the page source and read the og:image and twitter:image tags.
Expected: no Mixed Content message in the Console; S-4 prints PASS twice; every request goes to your own domain. The meta tags currently point to https://bolt.new/static/og_default.png, an image from a template site; replace it with an image hosted on your site or delete both tags.
T-25 · Secrets in the repository. Checks NFR-04.
1.  Run git ls-files and look for .env, sftp.json, FTP settings or key files.
2.  Run git grep -nEi "password|passwd|secret|token|api[_-]?key|ftp|BEGIN (RSA|OPENSSH|PRIVATE)".
3.  Run git log --all --oneline -S"password" and git log --all --diff-filter=D --name-only | sort -u.
4.  If installed, run gitleaks detect.
5.  Open the README and AGENTS files and read them for passwords or hosting logins.
Expected: no secret, hosting password or personal document in the files or in the history, including deleted files. If you find one, change that password first and only then clean the history.
T-26 · Deployed site check and performance. Checks NFR-05 and all acceptance criteria on the live address.
1.  On a real phone using mobile data (Wi-Fi off) open the live address and repeat T-01 to T-03, T-10 and T-14 quickly.
2.  On desktop open DevTools, Network, tick Disable cache, set throttling to Fast 4G and reload.
3.  Check that every request returns 200 and the files are index.html, css/style.css, js/translations.js, js/main.js and assets/profile.jpg.
4.  Open https://<SITE>/assets/profile.jpg directly, and compare file name capitals with the HTML.
5.  Read the transferred size and the load time in the bottom bar and sort requests by size.
6.  After every re-upload do a hard reload (Ctrl+Shift+R).
Expected: every request is 200 and the Console has no errors; the live site behaves as the local copy; file names match upper and lower case exactly (the host is case-sensitive); the whole page transfers under 2 MB (aim for under 1 MB) and shows content in under 3 seconds. The photo is probably the largest file: about 480 px wide and under about 200 KB is a good target (my suggestion, not a requirement).
6. Console snippets
Paste each snippet into the DevTools Console. Each prints PASS or FAIL. S-1 to S-4 are the four checks you asked for; S-5 and S-6 support T-05 and T-07.
S-1 · Every image has alt text
(() => {
  const imgs = [...document.images];
  const bad = imgs.filter(i => !i.hasAttribute('alt') || !i.alt.trim());
  console.log(bad.length ? 'FAIL' : 'PASS', imgs.length + ' images checked', bad);
})();
S-2 · html lang equals the selected language
(() => {
  const selected = document.querySelector('.lang-switch [aria-pressed="true"]')?.dataset.lang;
  const htmlLang = document.documentElement.lang;
  console.log(selected && htmlLang === selected ? 'PASS' : 'FAIL', { htmlLang, selected });
})();
S-3 · No horizontal scroll (set the device width first; at other widths ignore the warning)
(() => {
  const el = document.documentElement;
  const w = el.clientWidth, sw = el.scrollWidth;
  if (w !== 375) console.warn('Viewport is ' + w + ' px, not 375');
  console.log(sw <= w ? 'PASS' : 'FAIL', { viewport: w, scrollWidth: sw });
  [...document.querySelectorAll('body *')]
    .filter(e => e.getBoundingClientRect().right > w + 1)
    .forEach(e => console.log('Sticks out:', e));
})();
S-4 · Nothing loaded over http:// (run on the deployed https address after a fresh reload)
(() => {
  const loaded = performance.getEntriesByType('resource').map(r => r.name).filter(u => u.startsWith('http://'));
  const declared = [...document.querySelectorAll('[src],[href],[content]')]
    .map(e => e.getAttribute('src') || e.getAttribute('href') || e.getAttribute('content'))
    .filter(v => v && v.startsWith('http://'));
  console.log(location.protocol === 'https:' ? 'PASS' : 'FAIL', 'page protocol:', location.protocol);
  console.log(loaded.length + declared.length ? 'FAIL' : 'PASS', 'http:// resources', { loaded, declared });
})();
S-5 · Checker markers and page head
(() => {
  const want = ['intro','education','subjects','activities','projects','plans','contact','privacy'];
  const got = [...document.querySelectorAll('[data-section]')].map(e => e.dataset.section);
  const btns = ['kk','ru','en'].map(l => !!document.querySelector(`[data-testid="lang-${l}"]`));
  const head = {
    charset: !!document.querySelector('meta[charset]'),
    viewport: !!document.querySelector('meta[name="viewport"]'),
    title: document.title.trim().length > 3
  };
  console.log(JSON.stringify(got) === JSON.stringify(want) ? 'PASS' : 'FAIL', 'sections', got);
  console.log(btns.every(Boolean) ? 'PASS' : 'FAIL', 'language buttons', btns);
  console.log(Object.values(head).every(Boolean) ? 'PASS' : 'FAIL', 'head', head);
})();
S-6 · Translation keys match in all languages
(() => {
  const flat = (o, p = '') => Object.entries(o).flatMap(([k, v]) =>
    typeof v === 'object' ? flat(v, p + k + '.') : [p + k]);
  const en = flat(TRANSLATIONS.en);
  ['kk', 'ru'].forEach(l => {
    const keys = flat(TRANSLATIONS[l]);
    const missing = en.filter(k => !keys.includes(k));
    const extra = keys.filter(k => !en.includes(k));
    console.log(l, missing.length || extra.length ? 'FAIL' : 'PASS', { missing, extra });
  });
  const used = [...document.querySelectorAll('[data-i18n],[data-i18n-alt],[data-i18n-aria-label]')]
    .flatMap(e => [e.dataset.i18n, e.dataset.i18nAlt, e.dataset.i18nAriaLabel].filter(Boolean));
  const unknown = used.filter(k => !en.includes(k));
  console.log(unknown.length ? 'FAIL' : 'PASS', 'keys used in HTML but missing in English', unknown);
})();
7. Coverage and issues to expect
Every acceptance criterion and non-functional requirement has at least one test.
Requirement
Tests
AC-01, AC-02, AC-03
T-01, T-02, T-03
AC-04
T-06
AC-05
T-14
AC-06
T-09
AC-07
T-10
AC-08
T-13
AC-09
T-16
NFR-01 (responsiveness)
T-09, T-11, T-12
NFR-02 (accessibility)
T-15 to T-19
NFR-03 (privacy)
T-14
NFR-04 (security)
T-23, T-24, T-25
NFR-05 (performance)
T-18, T-26
NFR-06 (maintainability)
T-05
Reading your code, I expect these tests to fail or show findings. Confirm each one by running the test, then fix it.
1.  Study year (T-06). The intro says first-year, the education card says 3rd year, in all three languages. The Subjects list looks like first-year courses, so check which is right.
2.  Template leftover (T-24). og:image and twitter:image point to an image on bolt.new. Use your own image or remove both tags.
3.  Content hidden without JavaScript (T-19). The CSS starts cards, timeline items, the intro text and the photo at opacity 0 and only the script makes them visible. Without JavaScript, or in a browser without IntersectionObserver, they stay invisible. Limiting the hiding to pages where the script runs fixes it.
4.  Contrast (T-17). White text on the orange selected language button is about 3:1 by my estimate, below 4.5:1. A darker orange or dark text would pass.
5.  Heading under the sticky header (T-08, T-10). The sections have no scroll offset, so after a menu click the heading is probably partly covered, most of all at 375 px. A scroll-margin-top on the sections fixes it.
6.  No 404 page and no HTTPS redirect file (T-22, T-23). Neither was in the files you sent. Check the host's settings or add them.
7.  Names and Kazakh spelling (T-02). The Russian description and image alt spell the name as Кызыр Балжан, while the page text uses Kyzyr Balzhan. In the Kazakh Web-development text, тәжіриберім looks like a typo for тәжірибем. Ask a native speaker to read the Kazakh text.

## Output used
Everything the Claude responded was used.

## Problems found
None

## Changes made
none

## Verification sources
Launched snippets in DevTools on 2026-12-06
