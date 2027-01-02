/*
 * Дерево сторінок репо — єдине джерело для навігатора.
 * Нова HTML-сторінка стає рядком тут у тому самому кроці, коли її створено.
 *
 * Формат:
 *   { title, path }                      — сторінка (path — від кореня репо)
 *   { title, path, children: [ … ] }     — сторінка з вкладеними (наприклад, стани екрана)
 *   { title, path: "….html#id" }          — підвкладка: розділ сторінки за якорем
 *   { title, url }                       — зовнішнє посилання (напр. .md на GitHub), відкривається в новій вкладці
 *   { branch, pages: [ … ] }             — гілка-дропдаун; додається разом зі своєю першою сторінкою
 */
window.NAV_TREE = [
  { title: "Up to Us — старт", path: "index.html" },
  { branch: "Ресерч", pages: [
    { title: "Ресерч: підсумок", path: "research/research.html", children: [
      { title: "Конкуренти", path: "research/research.html#competitors" },
      { title: "Нові конкуренти", path: "research/research.html#competitors-new" },
      { title: "Malvi: розбір", path: "research/research.html#malvi" },
      { title: "Malvi у Threads", path: "research/research.html#malvi-threads" },
      { title: "Бенчмарк", path: "research/research.html#benchmark" },
      { title: "Патерни", path: "research/research.html#patterns" },
      { title: "Висновки", path: "research/research.html#conclusions" },
      { title: "Голоси пар", path: "research/research.html#voices" },
      { title: "Скрини", path: "research/research.html#screens" },
      { title: "Джерела", path: "research/research.html#sources" }
    ] }
  ] },
  { branch: "Персони і JTBD", pages: [
    { title: "Люди: що знаємо", path: "research/people.html", children: [
      { title: "Як читати", path: "research/people.html#how-to-read" },
      { title: "Спостереження", path: "research/people.html#observations" },
      { title: "Припущення", path: "research/people.html#unknowns" },
      { title: "Відгуки App Store", path: "research/people.html#appstore" }
    ] },
    { title: "Що допомагає парам на відстані", path: "research/social.html", children: [
      { title: "Звідки дані", path: "research/social.html#sources" },
      { title: "Закономірності", path: "research/social.html#patterns" },
      { title: "Threads українською", path: "research/social.html#threads" },
      { title: "Що шкодило", path: "research/social.html#hurt" },
      { title: "Що це означає для Up to Us", path: "research/social.html#implications" },
      { title: "Чого не вистачає", path: "research/social.html#gaps" }
    ] },
    { title: "Персони", path: "personas.html", children: [
      { title: "П1 Катя · primary", path: "personas.html#p1" },
      { title: "П2 Оксана", path: "personas.html#p2" },
      { title: "П3 Марко", path: "personas.html#p3" },
      { title: "П4 Андрій", path: "personas.html#p4" },
      { title: "Чому primary — Катя", path: "personas.html#why-primary" }
    ] },
    { title: "Jobs to be Done", path: "jtbd.html", children: [
      { title: "Main job", path: "jtbd.html#main" },
      { title: "Related jobs", path: "jtbd.html#related" },
      { title: "Emotional jobs", path: "jtbd.html#emotional" },
      { title: "Social jobs", path: "jtbd.html#social" },
      { title: "Гіпотези", path: "jtbd.html#hypotheses" },
      { title: "Jobs для кожної функції", path: "jtbd.html#features" },
      { title: "Валідація", path: "jtbd.html#validation" },
      { title: "Матриця", path: "jtbd.html#matrix" },
      { title: "Перевірка формулювань", path: "jtbd.html#check" }
    ] },
    { title: "Критика персон і JTBD", path: "research/personas-review.html", children: [
      { title: "Як читати", path: "research/personas-review.html#how-to-read" },
      { title: "Таблиця статусів", path: "research/personas-review.html#table" },
      { title: "Підсумок", path: "research/personas-review.html#summary" },
      { title: "Найризикованіше", path: "research/personas-review.html#risky" },
      { title: "3 питання", path: "research/personas-review.html#questions" },
      { title: "Суперечності", path: "research/personas-review.html#contradictions" },
      { title: "Що відкривали в інтернеті", path: "research/personas-review.html#web" }
    ] },
    { title: "Утримання пари", path: "research/retention.html", children: [
      { title: "Як читати", path: "research/retention.html#how-to-read" },
      { title: "Що знайшли", path: "research/retention.html#findings" },
      { title: "Threads українською", path: "research/retention.html#threads" },
      { title: "Життєвий цикл пари", path: "research/retention.html#lifecycle" },
      { title: "Гіпотези Г10–Г24", path: "research/retention.html#hypotheses" },
      { title: "Рішення 27.12", path: "research/retention.html#decisions" },
      { title: "Рішення 2.01", path: "research/retention.html#decisions-0201" },
      { title: "Конфлікти з брифом", path: "research/retention.html#conflicts" },
      { title: "Відкриті питання", path: "research/retention.html#open" }
    ] }
  ] },
  { branch: "Інформаційна архітектура", pages: [
    { title: "Сутності, екрани й навігація", path: "sitemap.html", children: [
      { title: "Основний список", path: "sitemap.html#main-list" },
      { title: "Що не стало сутністю", path: "sitemap.html#not-entities" },
      { title: "Під питанням", path: "sitemap.html#questionable" },
      { title: "Екрани", path: "sitemap.html#screens" },
      { title: "Навігація", path: "sitemap.html#navigation" },
      { title: "Трасування", path: "sitemap.html#tracing" },
      { title: "Чого не вистачає", path: "sitemap.html#gaps" },
      { title: "Архів", path: "sitemap.html#archive" }
    ] },
    { title: "User flows", path: "flows.html", children: [
      { title: "Чому ці flows", path: "flows.html#why" },
      { title: "Main job", path: "flows.html#main-job" },
      { title: "Почати, не чекаючи партнера", path: "flows.html#start-solo" },
      { title: "Сказати прямо, що мені потрібно", path: "flows.html#say-directly" },
      { title: "Знайти спільний час і чекати зустрічі", path: "flows.html#meeting" },
      { title: "Чого не вистачає", path: "flows.html#gaps" }
    ] }
  ] }
];
