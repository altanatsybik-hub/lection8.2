(function () {
  "use strict";

  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.from(document.querySelectorAll(s)); }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ===== TOAST ===== */
  var toast = $("#toast");
  var toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2200);
  }

  /* ===== МЕНЮ И ШАПКА ===== */
  var menuBtn = $("#menuBtn");
  var navLinks = $("#navLinks");
  var toTop = $("#toTop");

  function closeMenu() {
    if (!menuBtn || !navLinks) return;
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Открыть меню");
  }

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
    });
  }

  $$(".nav-links a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  window.addEventListener("scroll", function () {
    var y = window.scrollY;
    if (toTop) toTop.classList.toggle("show", y > 500);
  }, { passive: true });

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ===== REVEAL ===== */
  var revealEls = $$(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ===== ДАННЫЕ 8 ЛЕКЦИЙ ===== */
  var lecturesData = [
    {
      id: "lec-1", num: "Лекция 1", date: "04.09.2026",
      title: "Основы HTML: Структура и текст",
      desc: "Разбираем базовые теги, структуру HTML-документа, правила вложенности и форматирование текста.",
      points: [
        "Структура: <!DOCTYPE html>, <html>, <head>, <body>.",
        "Одиночные теги не требуют закрытия: <br>, <hr>, <img>, <input>, <meta>, <link>.",
        "Блочные элементы (div, p) занимают всю ширину; строчные (span, b, i) идут в потоке текста."
      ],
      fullText: '<h4>Основные элементы страницы</h4>' +
        '<p><strong>&lt;!DOCTYPE html&gt;</strong> — Объявляет современный стандарт. Всегда первая строка.</p>' +
        '<p><strong>&lt;html lang="ru"&gt;</strong> — Корневой элемент; lang помогает поисковикам и скринридерам.</p>' +
        '<p><strong>&lt;head&gt;</strong> — Служебная информация: кодировка, заголовок, стили. Не видна пользователю.</p>' +
        '<p><strong>&lt;meta charset="UTF-8"&gt;</strong> — Кодировка. Без неё будут «кракозябры» вместо кириллицы.</p>' +
        '<p><strong>&lt;meta name="viewport"&gt;</strong> — Корректное отображение на мобильных устройствах.</p>' +
        '<p><strong>&lt;title&gt;</strong> — Текст во вкладке браузера и в результатах поиска.</p>' +
        '<p><strong>&lt;body&gt;</strong> — Все видимое содержимое страницы.</p>' +
        '<p>Одиночные (пустые) теги не имеют закрывающего тега: &lt;br&gt;, &lt;hr&gt;, &lt;img&gt;, &lt;input&gt;, &lt;meta&gt;, &lt;link&gt;.</p>' +
        '<h4>Правила вложенности</h4>' +
        '<p><strong>Неправильно:</strong> &lt;p&gt;&lt;strong&gt;Жирный и &lt;em&gt;курсив&lt;/strong&gt;&lt;/em&gt;&lt;/p&gt;</p>' +
        '<p><strong>Правильно:</strong> &lt;p&gt;&lt;strong&gt;Жирный&lt;/strong&gt; и &lt;em&gt;курсив&lt;/em&gt;&lt;/p&gt;</p>' +
        '<h4>Форматирование текста</h4>' +
        '<p><strong>Жирный (визуально)</strong> — тег b.</p>' +
        '<p><strong>Важный (смысловое выделение)</strong> — тег strong.</p>' +
        '<p><em>Курсив (визуально)</em> — тег i.</p>' +
        '<p><em>Акцент (смысловое выделение)</em> — тег em.</p>' +
        '<p><mark>Выделение маркером</mark> — тег mark.</p>' +
        '<p><del>Зачёркнутый (удаленный текст)</del> — тег del.</p>' +
        '<p><ins>Вставленный текст</ins> — тег ins.</p>' +
        '<p>Нижний индекс — H&lt;sub&gt;2&lt;/sub&gt;O. Верхний индекс — x&lt;sup&gt;2&lt;/sup&gt;.</p>' +
        '<p><code>фрагмент кода</code> — тег code.</p>' +
        '<pre>предварительно отформатированный текст с сохранением пробелов</pre>' +
        '<p>&lt;blockquote&gt;Длинная цитата с указанием источника&lt;/blockquote&gt;.</p>' +
        '<p>&lt;q&gt;Короткая строчная цитата&lt;/q&gt;.</p>' +
        '<h4>Блочные и строчные элементы</h4>' +
        '<p><strong>Блочные:</strong> Занимают всю ширину, начинаются с новой строки.</p>' +
        '<p><strong>Строчные:</strong> Занимают только свое содержимое, идут в потоке текста.</p>' +
        '<p>Универсальные контейнеры: &lt;div&gt; (блочный, для группировки и стилей) и &lt;span&gt; (строчный).</p>' +
        '<p>Картинки: src — путь к файлу, alt — обязательный альтернативный текст (показывается, если картинка не загрузилась), width/height — размер в пикселях.</p>'
    },
    {
      id: "lec-2", num: "Лекция 2", date: "11.09.2026",
      title: "Семантическая верстка и структура сайта",
      desc: "Изучаем семантические теги (header, nav, main, section, article, footer) на примере портфолио.",
      points: [
        "Семантика описывает смысл контента, а не его внешний вид.",
        "Используйте <header>, <main>, <footer>, <article> и <section> вместо бесконечных <div>.",
        "Иерархия заголовков строго от <h1> до <h6> без пропусков уровней."
      ],
      fullText: '<h4>Пример структуры сайта-портфолио</h4>' +
        '<pre>&lt;!DOCTYPE html&gt;\n&lt;html lang="ru"&gt;\n&lt;head&gt;\n    &lt;meta charset="UTF-8"&gt;\n    &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;\n    &lt;meta name="description" content="Портфолио веб-разработчика Ивана Иванова"&gt;\n    &lt;title&gt;Иван Иванов — веб-разработчик&lt;/title&gt;\n    &lt;link rel="stylesheet" href="css/style.css"&gt;\n&lt;/head&gt;\n&lt;body&gt;\n    &lt;header&gt;\n        &lt;nav&gt;\n            &lt;a href="#about"&gt;Обо мне&lt;/a&gt;\n            &lt;a href="#skills"&gt;Навыки&lt;/a&gt;\n            &lt;a href="#projects"&gt;Проекты&lt;/a&gt;\n            &lt;a href="#contacts"&gt;Контакты&lt;/a&gt;\n        &lt;/nav&gt;\n        &lt;h1&gt;Иван Иванов&lt;/h1&gt;\n        &lt;p&gt;Начинающий веб-разработчик&lt;/p&gt;\n    &lt;/header&gt;\n\n    &lt;main&gt;\n        &lt;section id="about"&gt;\n            &lt;h2&gt;Обо мне&lt;/h2&gt;\n            &lt;img src="img/avatar.jpg" alt="Фото Ивана Иванова" width="200" height="200"&gt;\n            &lt;p&gt;Привет! Я изучаю &lt;strong&gt;веб-разработку&lt;/strong&gt; и создаю сайты на\n               &lt;em&gt;HTML и CSS&lt;/em&gt;.&lt;/p&gt;\n        &lt;/section&gt;\n    &lt;/main&gt;\n\n    &lt;footer&gt;\n        &lt;p&gt;© 2026 Иван Иванов. Учебный проект.&lt;/p&gt;\n    &lt;/footer&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre>'
    },
    {
      id: "lec-3", num: "Лекция 3", date: "18.09.2026",
      title: "Введение в JavaScript",
      desc: "Что такое JS, как его подключать, переменные, типы данных, шаблонные строки и условия.",
      points: [
        "JS оживляет страницу: реагирует на клики, меняет HTML/CSS без перезагрузки.",
        "Подключать скрипт лучше всего с атрибутом defer (выполнится после загрузки HTML).",
        "Всегда начинайте с const, переходите на let только если значение будет меняться."
      ],
      fullText: '<h4>Что такое JavaScript?</h4>' +
        '<p>JS — язык программирования, который выполняется в браузере и позволяет:</p>' +
        '<ol><li>Реагировать на клики, ввод текста, прокрутку.</li><li>Менять HTML и CSS без перезагрузки страницы.</li><li>Проверять данные форм до отправки.</li><li>Загружать данные с сервера (погода, шрифты, товары, комментарии).</li><li>Создавать слайдеры, игры, графики.</li></ol>' +
        '<h4>«Три кита» веб-страницы</h4>' +
        '<ul><li><strong>HTML</strong> — структура.</li><li><strong>CSS</strong> — оформление.</li><li><strong>JS</strong> — поведение.</li></ul>' +
        '<h4>Подключение скриптов</h4>' +
        '<p>Правильный способ — внешний файл:</p>' +
        '<pre>&lt;script src="js/script.js" defer&gt;&lt;/script&gt;</pre>' +
        '<p>Разбор:</p>' +
        '<ul><li><strong>src="js/script.js"</strong> — путь к файлу со скриптом.</li><li><strong>defer</strong> — скрипт выполнится после полной загрузки HTML.</li></ul>' +
        '<h4>Основы языка JS</h4>' +
        '<pre>let age = 20; // можно менять\nage = 67;\nconst name = "Жирный шрифт"; // константа\nname = "Курсив"; // ошибка</pre>' +
        '<p>Правило: всегда начинайте с const, переходите на let, только если значение действительно будет меняться.</p>' +
        '<h4>Типы данных</h4>' +
        '<pre>const text = "Сайй байна";\nconst number = 67;\nconst price = 0.0000002;\nconst isActive = true;\nconst empty = null;\nlet notSet;\nconst user = { name: "Артур", age: 52 };\nconst skills = ["HTML", "CSS", "JS"];</pre>' +
        '<h4>Условия</h4>' +
        '<pre>const hour = 14;\nif (hour &lt; 12) {\n  console.log("Всем доброе утро =)");\n} else if (hour &lt; 18) {\n  console.log("Всем добрый день =P");\n} else {\n  console.log("Всем добрый вечер =/");\n}</pre>'
    },
    {
      id: "lec-4", num: "Лекция 4", date: "02.10.2026",
      title: "Доступность (A11y) и SEO",
      desc: "Как делать сайты удобными для всех людей (включая незрячих) и при этом понятными для поисковиков.",
      points: [
        "Скринридеры читают семантику, а не просто текст подряд.",
        "Иерархия заголовков без перескоков, а alt для картинок — обязателен.",
        "Ссылка (a) — переход куда-то. Кнопка (button) — действие на странице.",
        "Минимальный контраст обычного текста по стандарту WCAG — 4.5:1."
      ],
      fullText: '<h4>Зачем это нужно?</h4>' +
        '<p>Accessibility (a11y) — практика создания сайтов, которыми могут пользоваться люди с любыми особенностями.</p>' +
        '<ul><li><strong>Не видит/слабовидящий:</strong> Скринридер озвучивает страницу. Важны: семантика, alt, заголовки.</li><li><strong>Снижен слух:</strong> Смотрит видео без звука. Важны: субтитры, транскрипт.</li><li><strong>Не различает цвета:</strong> Воспринимает только яркость. Важен контраст.</li><li><strong>Не пользуется мышью:</strong> Только клавиатура. Важен фокус.</li></ul>' +
        '<h4>Скринридеры</h4>' +
        '<p>Программа, которая озвучивает содержимое (NVDA, JAWS, VoiceOver).</p>' +
        '<h4>Семантика как фундамент</h4>' +
        '<p>Используйте &lt;nav&gt;, &lt;main&gt;, &lt;header&gt;, &lt;footer&gt;, &lt;article&gt;.</p>' +
        '<h4>Правила доступной разметки</h4>' +
        '<p><strong>Правило 1. Иерархия заголовков.</strong> Хорошо: h1, затем h2, затем h3. Плохо: перескок с h2 сразу на h4.</p>' +
        '<p><strong>Правило 2. Осмысленный alt.</strong> Для информативного изображения: alt="Рост 152". Для декоративного: alt="".</p>' +
        '<p><strong>Правило 3. Говорящие ссылки.</strong> Плохо: «Смотреть проект». Хорошо: «Смотреть проект «Сайт группы»».</p>' +
        '<p><strong>Правило 4. Ссылка не равно кнопка.</strong> &lt;a&gt; — переход. &lt;button&gt; — действие.</p>' +
        '<p><strong>Правило 5. Формы с подписями.</strong> Каждому полю — связанный &lt;label&gt;.</p>' +
        '<p><strong>Правило 6. Видимый фокус.</strong> CSS: :focus-visible { outline: 3px solid var(--color-main); }</p>' +
        '<p><strong>Правило 7. Контраст (WCAG).</strong> Обычный текст — 4.5:1. Крупный текст (≥24px) — 3:1.</p>'
    },
    {
      id: "lec-5", num: "Лекция 5", date: "09.10.2026",
      title: "Публикация сайта: хостинг и DNS",
      desc: "Как ваш сайт попадает в интернет: путь запроса, анатомия URL, хостинг, домены и коды состояния HTTP.",
      points: [
        "Опубликовать сайт = положить файлы на сервер, доступный всем.",
        "DNS переводит домен в IP-адрес (как телефонная книга).",
        "HTTPS шифрует трафик (обеспечивается SSL-сертификатом).",
        "Коды HTTP: 200 — OK, 404 — не найдено, 500 — ошибка сервера."
      ],
      fullText: '<h4>Что происходит, когда мы вводим адрес сайта?</h4>' +
        '<ol><li>Вводим: my-site.netlify.app</li><li>Браузер спрашивает DNS-сервер: «Какой IP-адрес у этого домена?»</li><li>DNS отвечает: «104.198.14.52»</li><li>Браузер устанавливает соединение с сервером и отправляет HTTP-запрос: GET /</li><li>Сервер находит файл и отвечает: 200 OK + index.html</li></ol>' +
        '<h4>Анатомия URL</h4>' +
        '<p>https://my-site.netlify.app/projects/web.html?lang=ru#skills</p>' +
        '<ul><li><strong>Протокол:</strong> https://</li><li><strong>Домен:</strong> my-site.netlify.app</li><li><strong>Путь:</strong> /projects/</li><li><strong>Файл:</strong> web.html</li><li><strong>Параметры:</strong> ?lang=ru</li><li><strong>Якорь:</strong> #skills</li></ul>' +
        '<h4>Хостинг</h4>' +
        '<p>Хостинг — услуга размещения файлов. Для статических сайтов подходят Netlify, GitHub Pages, Vercel.</p>' +
        '<h4>HTTP и HTTPS</h4>' +
        '<p>HTTP — данные летят открытым текстом. HTTPS — тот же HTTP + шифрование (SSL-сертификат).</p>' +
        '<h4>Коды состояния HTTP</h4>' +
        '<ul><li><strong>200</strong> — OK.</li><li><strong>301/302</strong> — Перенаправление.</li><li><strong>404</strong> — Не найдено.</li><li><strong>403</strong> — Доступ запрещен.</li><li><strong>500</strong> — Ошибка сервера.</li></ul>'
    },
    {
      id: "lec-6", num: "Лекция 6", date: "09.10.2026",
      title: "Git: установка и базовые команды",
      desc: "Как установить Git, настроить его, превратить папку в репозиторий и сделать первые коммиты.",
      points: [
        "Git — система контроля версий.",
        "Установка: git-scm.com/downloads",
        "Настройка: git config --global user.name \"Ваше имя\".",
        "Основные команды: git add, git commit, git push."
      ],
      fullText: '<h4>Установка Git</h4>' +
        '<ol><li>Скачайте с git-scm.com/downloads</li><li>В VS Code откройте терминал: Terminal -> New Terminal</li><li>Проверьте установку: <code>git --version</code>.</li></ol>' +
        '<h4>Настройка имени</h4>' +
        '<pre>git config --global user.name "Ваше имя"\ngit config --global user.email ваш@mail.ru</pre>' +
        '<h4>Превращаем папку в репозиторий</h4>' +
        '<pre>git init\ngit add .\ngit commit -m "Первый коммит"</pre>' +
        '<p>После этого можно связать с GitHub и отправить код командой <code>git push</code>.</p>'
    },
    {
      id: "lec-7", num: "Лекция 7", date: "2026",
      title: "CSS Grid и Flexbox",
      desc: "Как управлять сложными макетами и делать сайты, которые идеально смотрятся на телефонах и мониторах.",
      points: [
        "Flexbox — для выстраивания элементов в ряд или колонку (одномерные оси).",
        "Grid — для создания полноценных сеток (двумерный макет).",
        "Используйте медиа-запросы @media (max-width: 768px) для адаптации."
      ],
      fullText: '<h4>Flexbox</h4>' +
        '<p>Идеально подходит для выравнивания элементов по одной оси: например, для меню или карточек в ряд.</p>' +
        '<h4>CSS Grid</h4>' +
        '<p>Мощная двумерная система, которая позволяет создавать сложные макеты (шапка, боковая панель и контент).</p>' +
        '<h4>Адаптивность</h4>' +
        '<pre>@media (max-width: 768px) {\n  .card {\n    width: 100%;\n  }\n}</pre>' +
        '<p>Старайтесь использовать относительные единицы (%, vw, rem) вместо жестких пикселей.</p>'
    },
    {
      id: "lec-8", num: "Лекция 8", date: "2026",
      title: "Асинхронность и работа с API",
      desc: "Как общаться с сервером, забирать данные и обрабатывать ошибки, не подвешивая интерфейс.",
      points: [
        "Fetch возвращает Promise. Используйте async / await.",
        "Статусы 404 и 500 не вызывают catch. Проверяйте через if (!response.ok).",
        "JSON.parse() переводит строку в объект, а JSON.stringify() — наоборот."
      ],
      fullText: '<h4>Что такое API и Fetch</h4>' +
        '<p>API — интерфейс, через который фронтенд запрашивает данные у сервера. Функция <code>fetch()</code> возвращает промис.</p>' +
        '<pre>async function getFact() {\n  try {\n    const response = await fetch(\'https://catfact.ninja/fact\');\n    if (!response.ok) {\n      throw new Error(\'Ошибка: \' + response.status);\n    }\n    const data = await response.json();\n    console.log(data.fact);\n  } catch (error) {\n    console.error(\'Сетевая ошибка:\', error);\n  }\n}</pre>' +
        '<h4>Обработка ошибок</h4>' +
        '<p>Если сервер отвечает ошибкой 404 или 500, промис не перейдет в состояние reject, поэтому try/catch ее не поймает. Вы должны сами проверить свойство <code>response.ok</code>.</p>' +
        '<h4>JSON</h4>' +
        '<p>Полученные данные обычно в формате JSON. Преобразуйте их методом <code>response.json()</code>.</p>'
    }
  ];

  /* ===== ПРОГРЕСС ===== */
  var STORAGE_KEY = "lec09_read_state";
  var readMap = {};
  try { readMap = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch (e) { readMap = {}; }

  var accordionList = $("#accordionList");
  var readCountEl = $("#readCount");
  var totalCountEl = $("#totalCount");
  var statePctEl = $("#statePct");
  var heroPctEl = $("#heroPct");
  var stateBarFill = $("#stateBarFill");

  function updateProgressUI() {
    var total = lecturesData.length;
    var done = lecturesData.filter(function (l) { return !!readMap[l.id]; }).length;
    var pct = total > 0 ? Math.round((done / total) * 100) : 0;
    if (readCountEl) readCountEl.textContent = done;
    if (totalCountEl) totalCountEl.textContent = total;
    if (statePctEl) statePctEl.textContent = pct + "%";
    if (heroPctEl) heroPctEl.textContent = pct + "%";
    if (stateBarFill) stateBarFill.style.width = pct + "%";
  }

  /* ===== АККОРДЕОН ===== */
  function renderLectures() {
    if (!accordionList) return;

    var html = lecturesData.map(function (lec, index) {
      var isDone = !!readMap[lec.id];
      var pointsHtml = lec.points.map(function (pt) { return "<li>" + escapeHtml(pt) + "</li>"; }).join("");

      return (
        '<article class="acc-item' + (isDone ? " completed" : "") + '" id="item-' + lec.id + '">' +
          '<button type="button" class="acc-header" aria-expanded="false">' +
            '<div class="acc-title-wrap">' +
              '<span class="lec-burger" aria-hidden="true"><span></span></span>' +
              '<div>' +
                '<div style="display:flex; gap:8px; align-items:center; margin-bottom:4px;">' +
                  '<span style="font-family:var(--mono); font-size:.75rem; color:var(--accent); font-weight:600;">' + escapeHtml(lec.num) + '</span>' +
                  '<span style="font-size:.75rem; color:var(--muted); background:var(--surface2); padding:2px 8px; border-radius:12px;">' + escapeHtml(lec.date) + '</span>' +
                '</div>' +
                '<h3 style="margin-top:2px;">' + escapeHtml(lec.title) + '</h3>' +
              '</div>' +
            '</div>' +
            '<div class="acc-meta">' +
              '<span class="status-pill">' + (isDone ? "✓ Прочитано" : "Не прочитано") + '</span>' +
            '</div>' +
          '</button>' +
          '<div class="acc-body">' +
            '<div class="acc-grid">' +
              '<div>' +
                '<p style="color:var(--muted); font-size:.95rem; margin-bottom: 12px;"><strong>О чем:</strong> ' + escapeHtml(lec.desc) + '</p>' +
                '<div style="background: var(--surface2); padding: 16px; border-radius: var(--r-sm); margin-bottom: 16px;">' +
                  '<strong style="display:block; margin-bottom:8px; color:var(--primary);">🔑 Ключевые тезисы:</strong>' +
                  '<ul class="acc-points" style="margin:0;">' + pointsHtml + '</ul>' +
                '</div>' +
                '<div class="doc-links" style="display:flex; gap:10px; margin-bottom:16px;">' +
                  '<button type="button" class="btn btn-primary" data-open-modal="' + lec.id + '" style="padding: 10px 20px; font-size: .9rem;">📖 Открыть лекцию</button>' +
                '</div>' +
                '<label class="read-check">' +
                  '<input type="checkbox" data-check="' + lec.id + '"' + (isDone ? " checked" : "") + '>' +
                  '<span>Отметить лекцию как прочитанную</span>' +
                '</label>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    accordionList.innerHTML = html;

    // Аккордеон (открывается только одна)
    accordionList.querySelectorAll(".acc-header").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".acc-item");
        var willOpen = !item.classList.contains("open");
        
        // Закрываем все
        accordionList.querySelectorAll(".acc-item").forEach(function(el) {
          el.classList.remove("open");
          el.querySelector(".acc-header").setAttribute("aria-expanded", "false");
        });

        // Открываем текущий, если он был закрыт
        if (willOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });

    // Чекбоксы
    accordionList.querySelectorAll("input[data-check]").forEach(function (checkbox) {
      checkbox.addEventListener("change", function () {
        var id = checkbox.dataset.check;
        var item = checkbox.closest(".acc-item");
        var pill = item.querySelector(".status-pill");
        if (checkbox.checked) {
          readMap[id] = true;
          item.classList.add("completed");
          if (pill) pill.textContent = "✓ Прочитано";
          showToast("Лекция отмечена как прочитанная");
        } else {
          delete readMap[id];
          item.classList.remove("completed");
          if (pill) pill.textContent = "Не прочитано";
        }
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(readMap)); } catch (e) {}
        updateProgressUI();
      });
    });

    // Кнопки открытия модального окна
    accordionList.querySelectorAll("button[data-open-modal]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.dataset.openModal;
        var lec = lecturesData.find(function (x) { return x.id === targetId; });
        if (lec) {
          $("#modalDate").textContent = lec.date;
          $("#modalTitle").textContent = lec.title;
          $("#modalBody").innerHTML = lec.fullText;
          $("#lectureModal").classList.add("open");
        }
      });
    });

    updateProgressUI();
  }

  // Закрытие модального окна
  var modal = $("#lectureModal");
  var modalClose = $("#modalClose");
  if (modal && modalClose) {
    modalClose.addEventListener("click", function() {
      modal.classList.remove("open");
    });
    modal.addEventListener("click", function(e) {
      if (e.target === modal) modal.classList.remove("open");
    });
    document.addEventListener("keydown", function(e) {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        modal.classList.remove("open");
      }
    });
  }

  var resetBtn = $("#resetProgress");
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      readMap = {};
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
      renderLectures();
      showToast("Прогресс сброшен до 0%");
    });
  }

  renderLectures();

  /* ===== ТЕСТ (5 вопросов) ===== */
  var quiz = [
    { 
      q: "Какой тег объявляет современный стандарт HTML5 и всегда пишется в самой первой строке документа?", 
      options: [
        "&lt;html lang=\"ru\"&gt;", 
        "&lt;head&gt;", 
        "&lt;!DOCTYPE html&gt;", 
        "&lt;meta charset=\"UTF-8\"&gt;"
      ], 
      answer: 2, 
      explain: "Тег &lt;!DOCTYPE html&gt; всегда стоит первой строкой и указывает браузеру, что документ написан на HTML5." 
    },
    { 
      q: "Какой тег лучше всего подходит для выделения основного, уникального контента страницы (без шапки и подвала)?", 
      options: [
        "&lt;div&gt;", 
        "&lt;main&gt;", 
        "&lt;section&gt;", 
        "&lt;article&gt;"
      ], 
      answer: 1, 
      explain: "Семантический тег &lt;main&gt; указывает на главное содержимое страницы. Скринридеры могут сразу перейти к нему, пропустив меню." 
    },
    { 
      q: "В чем разница между let и const в JavaScript?", 
      options: [
        "let нельзя переприсваивать, а const можно",
        "const нельзя переприсваивать, а let можно",
        "Они абсолютно одинаковые",
        "const используется только для чисел"
      ], 
      answer: 1, 
      explain: "Переменную, объявленную через const, нельзя переприсвоить (она константа), а let — можно менять сколько угодно." 
    },
    { 
      q: "Что нужно обязательно добавить к полю ввода &lt;input&gt;, чтобы его корректно прочитали скринридеры?", 
      options: [
        "Только атрибут placeholder",
        "Атрибут title",
        "Связанный тег &lt;label for=\"...\"&gt;",
        "Атрибут style"
      ], 
      answer: 2, 
      explain: "Placeholder исчезает при вводе. Для доступности каждому &lt;input&gt; нужен связанный &lt;label&gt;." 
    },
    { 
      q: "Как правильно обработать HTTP-ошибку (например, 404) при работе с fetch()?", 
      options: [
        "Она автоматически попадет в блок catch",
        "Проверить свойство response.ok вручную",
        "Использовать только GET-запросы",
        "Ничего делать не нужно, fetch сам ее обработает"
      ], 
      answer: 1, 
      explain: "fetch вызывает ошибку (catch) только при сбое сети. Статусы 404 и 500 не являются ошибками сети, поэтому их нужно проверять вручную через if (!response.ok)." 
    }
  ];

  var quizCard = $("#quizCard");
  var quizCount = $("#quizCount");
  var quizScore = $("#quizScore");
  var quizBar = $("#quizBar");
  var quizNext = $("#quizNext");
  var quizRestart = $("#quizRestart");
  var qIndex = 0, score = 0, answered = false, finished = false;

  function renderQuiz() {
    if (!quizCard) return;
    finished = false;

    if (qIndex >= quiz.length) {
      finished = true;
      if (quizBar) quizBar.style.width = "100%";
      if (quizCount) quizCount.textContent = "Тест завершён";
      if (quizNext) { quizNext.disabled = true; quizNext.textContent = "Тест завершён"; }
      var pct = Math.round((score / quiz.length) * 100);
      quizCard.innerHTML =
        '<div class="quiz-result">' +
          '<div class="result-score">' + score + ' / ' + quiz.length + '</div>' +
          '<h3 style="margin:12px 0 8px;">Результат: ' + pct + '%</h3>' +
          '<p style="color:var(--muted);">Вы успешно прошли проверку по материалам курса.</p>' +
        '</div>';
      return;
    }

    var item = quiz[qIndex];
    answered = false;
    if (quizCount) quizCount.textContent = "Вопрос " + (qIndex + 1) + " / " + quiz.length;
    if (quizScore) quizScore.textContent = "Верно: " + score;
    if (quizBar) quizBar.style.width = (qIndex / quiz.length) * 100 + "%";

    var optionsHtml = item.options.map(function (opt, i) {
      return '<button type="button" class="quiz-opt" data-i="' + i + '">' +
        '<span class="key">' + String.fromCharCode(65 + i) + '</span>' +
        '<span>' + opt + '</span>' +
      '</button>';
    }).join("");

    quizCard.innerHTML =
      '<div class="quiz-q">' + item.q + '</div>' +
      '<div class="quiz-options">' + optionsHtml + '</div>' +
      '<div class="quiz-explain" id="quizExplain"></div>';

    quizCard.querySelectorAll(".quiz-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (answered) return;
        answered = true;
        var chosen = +btn.dataset.i;
        quizCard.querySelectorAll(".quiz-opt").forEach(function (o, i) {
          o.disabled = true;
          if (i === item.answer) o.classList.add("correct");
        });
        if (chosen === item.answer) score++;
        else btn.classList.add("wrong");
        var ex = $("#quizExplain");
        if (ex) { ex.textContent = item.explain; ex.classList.add("show"); }
        if (quizScore) quizScore.textContent = "Верно: " + score;
        if (quizNext) quizNext.disabled = false;
      });
    });

    if (quizNext) {
      quizNext.disabled = true;
      quizNext.textContent = qIndex === quiz.length - 1 ? "Показать результат ->" : "Следующий вопрос ->";
    }
  }

  if (quizNext) {
    quizNext.addEventListener("click", function () {
      if (!finished && answered) { qIndex++; renderQuiz(); }
    });
  }

  if (quizRestart) {
    quizRestart.addEventListener("click", function () {
      qIndex = 0; score = 0; renderQuiz();
    });
  }

  renderQuiz();
})();