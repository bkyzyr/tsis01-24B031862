---
id: 6
date: 2026-12-06
tool: Claude
model: Sonnet 5.5
stage: review
---
## Prompt summary
Asked the assistant to review the finished code against requirements, security, accessibility and maintainability.

## Exact prompt
Act as a code reviewer for my static personal website. Review it in four areas: (1) requirements, (2) security, (3) accessibility, (4) maintainability. My requirements and acceptance criteria are below.
For every finding give: an ID (R-01, R-02 and so on), severity, file and line or selector, what is wrong, and the suggested fix. Do not report style opinions without a concrete reason. Mark which findings you are sure about and which need checking. At the end list what is already good.
Check these in particular: data-testid on lang-kk, lang-ru, lang-en and menu; data-section values intro, education, subjects, activities, projects, plans, contact, privacy; html lang switching; meta charset, viewport and title; alt text on all images; no horizontal scroll at 375 px; no http:// assets; privacy (no phone number, address or grades); translation consistency between kk, ru and en; unused code; exposed secrets.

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
index.html:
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

translations.js:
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

main.js:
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

style.css:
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


## Complete response
# Code review: personal website

I read the files by hand and did not render the page, so layout and contrast findings are marked accordingly. "Sure" means it follows directly from the code. "Check" means it needs a browser, a native speaker or your own knowledge.

## Requirements

**R-01 · High · Sure**
`index.html #intro .intro-lead` and `translations.js` `intro.text` (en, kk, ru) say "first-year", but `education.kbtuMeta` says "3rd year". This contradicts FR-02 and FR-03 and fails AC-04 accuracy.
Fix: pick the correct year and change all six strings together.

**R-02 · High · Check**
`education.schoolTitle` is "SITE" with the meta "My previous school". SITE is also the name of KBTU's School of Information Technology and Engineering. If it is your faculty, FR-03 and AC-04 (previous school) are not met. If it is a real school, give its full name.
Fix: use the full school name in all three languages, or replace the entry.

**R-03 · Medium · Sure**
`#projects` contains only a placeholder, so FR-06 ("shows projects") is not met yet. AC-08 passes only trivially.
Fix: add at least one project with a safe HTTPS link, or record this as a known gap in the README.

**R-04 · Low · Check**
I cannot see the README or AGENTS file (NFR-06). I also cannot confirm that `https://github.com/bkyzyr` exists (AC-08).
Fix: open the link and send me the two docs if you want them reviewed.

## Translation consistency

**R-05 · Medium · Check (native speaker needed)**
In the Kazakh text:
- `subjects.webText` has "тәжіриберім", which looks like a misspelling of "тәжірибем" and is ungrammatical in context.
- `subjects.dbText` is a sentence fragment with no main verb.
- `intro.text` uses "тату" (peaceful, harmonious) for "friendly", and a word like "ашық" or "қарым-қатынасқа ашық" may fit better.

**R-06 · Medium · Check**
In the Russian text, `subjects.webText` has "научился" and `metaDescription` has "студента", both masculine. If the owner is female, use "научилась" and "студентки". Also, `intro.name` is "Kyzyr Balzhan" in Latin script, while `metaDescription` and `imageAlt` use "Кызыр Балжан". Pick one form.

**R-07 · Low · Sure**
Every English string exists twice, once in `index.html` and once in `translations.js`. That is a reasonable no-JS fallback, but it conflicts with NFR-06 ("all translations in one file"). Anyone editing a text must change two places.
Fix: keep it deliberately and document it in the README, or build the HTML from the translations.

All three languages have identical keys, and no key is missing from kk or ru.

## Accessibility and behavior

**R-08 · High · Sure**
`style.css`, the `@media (prefers-reduced-motion: no-preference)` block, sets `.card, .timeline-item, .intro-text, .avatar` to `opacity: 0`. Only `main.js` adds `.visible`. Without JavaScript, or in a browser without `IntersectionObserver` (where `setupReveal` returns early), most of the page stays invisible.
Fix: have JS add a `js` class to `<html>` and scope the hidden state to `.js .card` and so on. In `setupReveal`, add `.visible` to all items when `IntersectionObserver` is missing.

**R-09 · Medium · Sure (race condition)**
`main.js` `setupProfilePhoto` runs `check()` once at load, when the image may not have finished loading. `img.complete` is then false, so the fallback shows and the photo is hidden. Only an `error` listener is attached, so a successful load never restores it.
Fix: add `img.addEventListener("load", check)`.

**R-10 · Medium · Sure (calculated, verify with a tool)**
`.lang-switch button[aria-pressed="true"]` is white text on `#e8720c`, about 3.1:1, below the 4.5:1 required for small text. The `--accent-dark` colour (`#c25d05`) is only about 4.3:1.
Fix: use a darker orange for filled backgrounds, such as `#b45309`, or dark text on the orange.

**R-11 · Medium · Sure**
The header is `position: sticky`, but the sections have no `scroll-margin-top`. Nav links therefore scroll headings under the header.
Fix: `section[id] { scroll-margin-top: 4.5rem; }`.

**R-12 · Medium · Sure**
In `setupMenu`, clicking a language button closes the menu. The focused button becomes `display: none`, so keyboard focus is lost, and the user must reopen the menu to try another language. Escape also does not close the menu.
Fix: close on links only (not `.lang-switch`), add an Escape handler that returns focus to `.menu-button`. This also supports AC-07's "language buttons stay reachable".

**R-13 · Medium · Check**
Between 769 px and about 1000 px the header holds the brand (`nowrap`), 8 links and 3 language buttons. Russian labels such as "Образование" and "Приватность" are long, so the nav will wrap to several lines and the header will get tall. This is not a scroll bug, but NFR-01 asks for usability.
Fix: raise the mobile breakpoint to about 960px (in both CSS and the `768` in the resize handler).

**R-14 · Low · Sure**
`<nav aria-label="Site">` has no `data-i18n-aria-label`, so it stays English in kk and ru. The static `aria-label="Open menu"` on the button is also replaced by "Menu" after load.
Fix: translate the nav label and use one consistent button label.

**R-15 · Low · Sure**
`:focus-visible { border-radius: 4px; }` changes the element's own shape on focus, so the pill-shaped language buttons turn square.
Fix: remove the `border-radius` and let the outline follow the element.

**R-16 · Low · Sure**
`.card.visible { transform: none; }` appears later with the same specificity as `.card:hover`, so the hover lift never applies. The reveal block's `transition` also replaces the card's `box-shadow` transition.
Fix: raise the hover rule's specificity (`.card.visible:hover`) and list all transitions together.

**R-17 · Low · Sure**
The email and GitHub links have visible text plus a `visually-hidden` label, so a screen reader reads both ("kyzyrbalzhan@gmail.com Send me an email").
Fix: use a translated `aria-label` or visible text, not both.

**R-18 · Low · Check**
`data-testid="menu"` is on a button that is `display: none` above 768 px. A test that clicks it will fail on desktop viewports.
Fix: make the tests set a 375 px viewport.

Images: there is one `<img>`, it has a translated non-empty `alt`, and the decorative SVGs have `aria-hidden`. AC-09 passes.

## Security and privacy

**R-19 · Medium · Sure**
`index.html` has `og:image` and `twitter:image` pointing to `https://bolt.new/static/og_default.png`. This is a leftover from the generator, so shared links show an unrelated third-party image and depend on someone else's server. There is also no `og:title` or `og:description`.
Fix: host your own image under `assets/`, or remove all three tags.

**R-20 · Low · Check**
`assets/profile.jpg` was not provided. Photos often carry EXIF data (GPS location, device, time). It should also be about twice the displayed size (around 480 px), well under the 2 MB budget (NFR-05).
Fix: strip the metadata and resize before committing.

**R-21 · Low · Sure**
There is no Content-Security-Policy. The site has no inline scripts or styles, so a policy is easy:
`<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:">`.
If you serve it from a host that supports headers, use a header instead.

**R-22 · Info · Sure**
A search for `http://` finds `http://www.w3.org/2000/svg` in the favicon. This is an XML namespace string, not a network request, so it does not break NFR-04. All real URLs are HTTPS.

**R-23 · Info**
The email address is plain text in `mailto:`, so spam bots will find it. This is required by FR-08 and is your choice. A contact form service would avoid it.

I found no secrets, keys or tokens in the four files. Git history and files like `.env` were not provided, so please check those. The JS uses `textContent` and never `innerHTML`, so there is no DOM-injection risk.

## Maintainability

**R-24 · Low · Sure**
Unused or duplicated code:
- `.icon-menu` is a class on the menu SVG path and has no CSS.
- `activity-icon` is on the SVGs in both the activity cards and the plan cards but has no CSS rule.
- `.activity-card svg` and `.plan-card svg` are identical blocks.

Fix: remove the class and merge the two selectors into a shared `.icon-card svg` rule.

## What is already good

- The four test hooks (`lang-kk`, `lang-ru`, `lang-en`, `menu`) and all eight `data-section` values are present and correctly spelled.
- `lang` switching works as intended: `applyLanguage` updates `html lang`, the title, the meta description, alt text and aria labels, with a safe `localStorage` wrapper and an English fallback.
- `<meta charset>` comes first, with viewport and title. There is a skip link, a logical h1 to h2 to h3 order, a labelled nav, `aria-pressed` on language buttons and `aria-expanded` on the menu button.
- The site has no external scripts, fonts or trackers. The privacy section matches the code, with no phone number, address or grades published.
- Reduced-motion preferences are respected, and the CSS is clean (custom properties and a single breakpoint).
- A narrow screen should not scroll horizontally: grids use `auto-fit`, and `img` has `max-width: 100%`. I'd still check it in a 375 px viewport (AC-06).

To fix the highest-impact items first, start with R-01, R-02 and R-08, then R-09 and R-19.

## Output used
R-01 · High · Sure
index.html #intro .intro-lead and translations.js intro.text (en, kk, ru) say "first-year", but education.kbtuMeta says "3rd year". This contradicts FR-02 and FR-03 and fails AC-04 accuracy.
Fix: pick the correct year and change all six strings together.

R-02 · High · Check
education.schoolTitle is "SITE" with the meta "My previous school". SITE is also the name of KBTU's School of Information Technology and Engineering. If it is your faculty, FR-03 and AC-04 (previous school) are not met. If it is a real school, give its full name.
Fix: use the full school name in all three languages, or replace the entry.

R-03 · Medium · Sure
#projects contains only a placeholder, so FR-06 ("shows projects") is not met yet. AC-08 passes only trivially.
Fix: add at least one project with a safe HTTPS link, or record this as a known gap in the README.

R-04 · Low · Check
I cannot see the README or AGENTS file (NFR-06). I also cannot confirm that https://github.com/bkyzyr exists (AC-08).
Fix: open the link and send me the two docs if you want them reviewed.

Translation consistency

R-05 · Medium · Check (native speaker needed)
In the Kazakh text:

subjects.webText has "тәжіриберім", which looks like a misspelling of "тәжірибем" and is ungrammatical in context.
subjects.dbText is a sentence fragment with no main verb.
intro.text uses "тату" (peaceful, harmonious) for "friendly", and a word like "ашық" or "қарым-қатынасқа ашық" may fit better.

R-06 · Medium · Check
In the Russian text, subjects.webText has "научился" and metaDescription has "студента", both masculine. If the owner is female, use "научилась" and "студентки". Also, intro.name is "Kyzyr Balzhan" in Latin script, while metaDescription and imageAlt use "Кызыр Балжан". Pick one form.

R-07 · Low · Sure
Every English string exists twice, once in index.html and once in translations.js. That is a reasonable no-JS fallback, but it conflicts with NFR-06 ("all translations in one file"). Anyone editing a text must change two places.
Fix: keep it deliberately and document it in the README, or build the HTML from the translations.

All three languages have identical keys, and no key is missing from kk or ru.

## Problems found
none

## Changes made
none
## Verification sources
checked every ouput and test by myself
