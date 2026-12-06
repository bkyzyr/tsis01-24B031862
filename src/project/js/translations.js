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
