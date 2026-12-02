import {
  enter,
  closeDialog,
  showMenu,
  hideMenu,
  transitionChart,
  initializeMotion,
  timing,
} from "./motion.js";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const english = Object.fromEntries(
  $$("[data-i18n]").map((element) => [element.dataset.i18n, element.innerHTML]),
);
const russian = {
  skip: "Перейти к содержимому",
  navProduct: "Решение",
  navTech: "Технология",
  software: "ПО",
  navAbout: "О нас",
  navContacts: "Контакты",
  contactButton: "Связаться",
  heroLabel: "Точность, которая защищает.",
  heroTitle: "Ясная картина.<br /><span>Надёжная сеть.</span>",
  heroDescription:
    "Лазерный анализ газов. Интеллектуальная диагностика.<br />Знайте состояние трансформатора. Предупреждайте отказы.",
  explore: "Открыть Laser DGA",
  howWorks: "Как это работает ",
  heroNote: "Экспертиза в лазерах. Решения для энергетики.",
  visualLabel: "Интеллект в основе вашей энергосистемы",
  visualCaption: "От невидимых газов.<br />К понятным решениям.",
  signalTitle: "Каждый сигнал важен.",
  signalText: "Непрерывный анализ растворённых газов",
  metric1: "Диагностические газы и влага",
  metric2: "Газов-носителей и расходников",
  metric3Value: "До 3",
  metric3: "Трансформаторов на один анализатор",
  metric4: "Контроль состояния оборудования",
  productLabel: "Комплексное решение Laser DGA",
  productTitle: "Малые сигналы.<br />Большая защита.",
  productIntro:
    "Анализ растворённых газов помогает понять состояние трансформатора. От точного измерения — к обоснованным решениям в единой системе.",
  stageLabel: "Онлайн-газоанализатор",
  deviceAnnotation: "Точность в каждой детали.",
  productSubtitle: "Уверенность начинается<br />с точных измерений.",
  productDescription:
    "Вакуумная экстракция газов и диодно-лазерная абсорбционная спектроскопия (TDLAS). Селективные измерения с самокалибровкой, без влияния летучих органических соединений.",
  feature1Title: "Точность без помех",
  feature1Text: "Селективное измерение отдельных газов даже в присутствии ЛОС.",
  feature2Title: "Меньше обслуживания. Больше уверенности.",
  feature2Text:
    "Без газа-носителя и калибровочного газа. Встроенный опорный канал.",
  feature3Title: "Для вашей инфраструктуры",
  feature3Text:
    "Экстракция не зависит от типа масла. До трёх трансформаторов на один прибор.",
  specs: "Технический обзор",
  gasLabel: "Полная картина — молекула за молекулой",
  techLabel: "Наука, стоящая за сигналом",
  techTitle: "Лазерная точность.<br />По своей природе.",
  techIntro:
    "У каждой молекулы есть уникальный спектральный «отпечаток». Лазерная технология считывает его — обеспечивая селективность диагностики трансформаторов.",
  spectrumTitle: "Молекулярный спектр поглощения",
  spectrumAbsorption: "Интенсивность поглощения",
  spectrumWave: "Длина волны",
  illustration: "Иллюстрация технологии — не данные измерений",
  tech1: "Извлечь",
  tech1Text:
    "Вакуумная экстракция отделяет растворённые газы от трансформаторного масла независимо от его типа.",
  tech2: "Определить",
  tech2Text:
    "Узкополосный лазер распознаёт целевые газы по их уникальным линиям поглощения.",
  tech3: "Понять",
  tech3Text:
    "MAYAK превращает тренды измерений в диагностические выводы и рекомендации по обслуживанию.",
  techFootnote: "Космическая экспертиза. Земные задачи энергетики.",
  techFootnote2: "От спектроскопии — к защите оборудования.",
  mayakLabel: "MAYAK: интеллектуальная диагностика",
  mayakTitle: "От данных.<br />К следующему шагу.",
  mayakDescription:
    "Смотрите глубже отдельных измерений. MAYAK объединяет мониторинг, прогнозные модели и рекомендации по обслуживанию в одном интерфейсе.",
  mayak1: "Раннее выявление развивающихся дефектов",
  mayak2: "Объединение онлайн- и офлайн-диагностики",
  mayak3: "Обоснованные решения об обслуживании",
  mayakAction: "Обсудить вашу задачу",
  demo: "Интерактивное демо",
  assetOverview: "Состояние оборудования",
  transformer: "Силовой трансформатор Т-01",
  normal: "Норма",
  gasTrend: "Динамика растворённых газов",
  diagnostic: "Диагностика",
  noFault: "В этом примере дефекты не выявлены",
  demoDisclaimer: "Иллюстративные данные. Демо не подключено к трансформатору.",
  aboutCaption: "Laser DGA на объекте",
  aboutLabel: "Инженерия с ясной целью",
  aboutTitle: "Глубокая экспертиза.<br />Практическая задача.",
  aboutText:
    "Мы объединяем опыт в оптике, электронике и прикладной лазерной спектроскопии, чтобы защищать инфраструктуру, от которой зависит повседневная жизнь.",
  aboutText2:
    "Разработка Laser DGA началась в 2020 году. Опыт участников команды включает мониторинг парниковых газов, квантовую связь и TDLAS для европейской миссии ExoMars.",
  location: "Хельсинки, Финляндия.<br />Для мировой энергетики.",
  contactLabel: "Надёжная энергосистема начинается с диалога",
  contactTitle: "Узнайте, что говорят<br />ваши данные.",
  contactAction: "Обсудить проект",
  footerTagline: "Понятные данные. Уверенные решения.",
  backTop: "Наверх",
  demoFooter: "Демонстрационная концепция.",
  privacy: "Конфиденциальность",
  original: "Оригинальный сайт",
  formLabel: "Начнём с вашей задачи",
  formTitle: "Расскажите о вашем проекте.",
  formIntro:
    "Подготовьте обращение и отправьте его из почтового приложения. Демо не отправляет и не хранит данные.",
  name: "Ваше имя",
  email: "Рабочая почта",
  company: "Компания",
  interest: "Меня интересует",
  message: "Несколько слов о проекте",
  prepare: "Подготовить обращение",
  successTitle: "Обращение подготовлено.",
  successText:
    "Письмо пока не отправлено. Откройте почтовое приложение, проверьте текст и отправьте его на market@laser-dga.com.",
  openEmail: "Открыть почту",
  downloadEnquiry: "Скачать обращение в текстовом файле",
};
let language = "en";
let enquiry = "";
const contactDialog = $("#contact-dialog");
const informationDialog = $("#information-dialog");

// Translations are fixed application-owned strings. Only these supported tags
// are converted to elements; no HTML parser or dynamic HTML sink is used.
function renderTranslation(element, text) {
  text = text.replaceAll("&amp;", "&").replaceAll("&nbsp;", " ");
  const fragment = document.createDocumentFragment();
  const pieces = text.split(/(<br\s*\/?>|<span[^>]*>.*?<\/span>)/g);
  for (const piece of pieces) {
    if (/^<br/.test(piece)) fragment.append(document.createElement("br"));
    else if (piece.startsWith("<span")) {
      const span = document.createElement("span");
      if (piece.includes('class="play-icon"')) span.className = "play-icon";
      if (piece.includes('aria-hidden="true"'))
        span.setAttribute("aria-hidden", "true");
      span.textContent = piece.replace(/<[^>]*>/g, "");
      fragment.append(span);
    } else fragment.append(document.createTextNode(piece));
  }
  element.replaceChildren(fragment);
}

function closeMenu() {
  const menu = $("#mobile-nav");
  const wasOpen = $(".menu-button").getAttribute("aria-expanded") === "true";
  if (wasOpen)
    hideMenu(
      menu,
      () => $(".menu-button").getAttribute("aria-expanded") === "false",
    );
  $(".menu-button").setAttribute("aria-expanded", "false");
  $(".menu-button").setAttribute(
    "aria-label",
    language === "ru" ? "Открыть меню" : "Open menu",
  );
}

$("#language").addEventListener("click", () => {
  language = language === "en" ? "ru" : "en";
  document.documentElement.lang = language;
  $$('a[href*="tcim-mayak.html"]').forEach((link) =>
    link.setAttribute(
      "href",
      "./tcim-mayak.html" + (language === "ru" ? "?lang=ru" : ""),
    ),
  );
  const dictionary = language === "ru" ? russian : english;
  $$("[data-i18n]").forEach((element) =>
    renderTranslation(
      element,
      dictionary[element.dataset.i18n] ?? english[element.dataset.i18n],
    ),
  );
  $("#language").firstChild.textContent = language.toUpperCase() + " ";
  $("#language").setAttribute(
    "aria-label",
    language === "ru"
      ? "RU: переключить на английский"
      : "EN: Switch to Russian",
  );
  document.title =
    language === "ru"
      ? "Laser DGA — Ясная картина. Надёжная сеть."
      : "Laser DGA — Clarity for a stronger grid";
  $$(".dialog-close").forEach((button) =>
    button.setAttribute(
      "aria-label",
      language === "ru" ? "Закрыть окно" : "Close dialog",
    ),
  );
  const options =
    language === "ru"
      ? [
          "Газоанализатор Laser DGA",
          "Программное обеспечение MAYAK",
          "Комплексный мониторинг",
          "Общий вопрос",
        ]
      : [
          "Laser DGA analyzer",
          "MAYAK software",
          "Integrated monitoring solution",
          "General enquiry",
        ];
  $$('select[name="interest"] option').forEach((option, index) => {
    option.value = [
      "Laser DGA analyzer",
      "MAYAK software",
      "Integrated monitoring solution",
      "General enquiry",
    ][index];
    option.textContent = options[index];
  });
  closeMenu();
});

$(".menu-button").addEventListener("click", () => {
  const open = $(".menu-button").getAttribute("aria-expanded") !== "true";
  if (!open) {
    closeMenu();
    return;
  }
  showMenu($("#mobile-nav"));
  $(".menu-button").setAttribute("aria-expanded", String(open));
  $(".menu-button").setAttribute(
    "aria-label",
    language === "ru"
      ? open
        ? "Закрыть меню"
        : "Открыть меню"
      : open
        ? "Close menu"
        : "Open menu",
  );
});
$$("#mobile-nav a").forEach((link) =>
  link.addEventListener("click", closeMenu),
);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".header")) closeMenu();
});
matchMedia("(min-width: 1024px)").addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});

function openDialog(dialog) {
  dialog.classList.remove("is-closing");
  dialog.getAnimations().forEach((animation) => animation.cancel());
  dialog.showModal();
  enter(dialog, { distance: 14, scale: 0.985 });
  document.body.classList.add("modal-open");
}

$$("[data-contact]").forEach((button) =>
  button.addEventListener("click", () => {
    closeMenu();
    $("#contact-form").reset();
    $("#form-view").hidden = false;
    $("#success-view").hidden = true;
    enquiry = "";
    $("#enquiry-preview").textContent = "";
    $("#send-email").removeAttribute("href");
    $('select[name="interest"]').value =
      button.dataset.interest || "Laser DGA analyzer";
    openDialog(contactDialog);
  }),
);

$$("dialog").forEach((dialog) => {
  dialog
    .querySelector(".dialog-close")
    .addEventListener("click", () => closeDialog(dialog));
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    )
      closeDialog(dialog);
  });
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeDialog(dialog);
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    if (dialog === contactDialog) {
      $("#contact-form").reset();
      $("#enquiry-preview").textContent = "";
      $("#send-email").removeAttribute("href");
      enquiry = "";
    }
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const controls = [
      ...dialog.querySelectorAll(
        'a[href],button:not(:disabled),input,select,textarea,[tabindex="0"]',
      ),
    ].filter((element) => element.getClientRects().length > 0);
    const first = controls[0],
      last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
});

$("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  for (const field of form.querySelectorAll("input, textarea")) {
    field.value = field.value.trim();
    field.setCustomValidity("");
    if (field.required && !field.value)
      field.setCustomValidity(
        language === "ru"
          ? "Заполните это поле."
          : "Please fill out this field.",
      );
    if (field.name !== "message")
      field.value = field.value.replace(/[\r\n\u0000-\u001f\u007f]/g, "");
  }
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  enquiry = `Laser DGA — project enquiry\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}\nCompany: ${data.get("company") || "—"}\nInterest: ${data.get("interest")}\n\n${data.get("message")}`;
  // User input is rendered only as text. Both mailto parameters are encoded.
  $("#enquiry-preview").textContent = enquiry;
  $("#send-email").href =
    `mailto:market@laser-dga.com?subject=${encodeURIComponent("Laser DGA — project enquiry")}&body=${encodeURIComponent(enquiry)}`;
  $("#form-view").hidden = true;
  $("#success-view").hidden = false;
  enter($("#success-view"), { distance: 8 });
  contactDialog.setAttribute("aria-labelledby", "success-heading");
  $("#success-view h2").id = "success-heading";
  $("#send-email").focus();
  contactDialog.scrollTop = 0;
});
$("#contact-form").addEventListener("input", (event) => {
  if ("setCustomValidity" in event.target) event.target.setCustomValidity("");
});
contactDialog.addEventListener("close", () =>
  contactDialog.setAttribute("aria-labelledby", "contact-dialog-title"),
);
$("#download-enquiry").addEventListener("click", () => {
  if (!enquiry) return;
  const url = URL.createObjectURL(
    new Blob([enquiry], { type: "text/plain;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "laser-dga-enquiry.txt";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

$$(".tech-step").forEach((button) =>
  button.addEventListener("click", () => {
    $$(".tech-step").forEach((step) => {
      const active = step === button;
      step.classList.toggle("active", active);
      step.setAttribute("aria-expanded", String(active));
      if (active)
        enter(step.querySelector("p"), { distance: 6, duration: timing.fast });
    });
  }),
);

const gasValues = {
  CH4: 12.4,
  C2H2: 0.3,
  C2H4: 7.8,
  CO: 19.2,
  CO2: 24.7,
  C2H6: 5.1,
};
const chartPatterns = {
  24: [
    3, 5, 2, 4, 8, 6, 9, 7, 11, 8, 10, 7, 8, 12, 9, 10, 7, 11, 12, 10, 9, 13,
    11, 12,
  ],
  7: [
    0, 3, 2, 7, 4, 6, 9, 4, 8, 9, 6, 10, 7, 12, 9, 10, 11, 7, 12, 8, 11, 10, 14,
    12,
  ],
  30: [
    0, 3, 7, 5, 1, 4, 6, 9, 7, 10, 6, 7, 10, 12, 9, 8, 11, 12, 7, 9, 11, 15, 13,
    12,
  ],
};
let gas = "CH4";
let period = "24";
function updateChart() {
  const value = gasValues[gas];
  $("#gas-value").textContent = value.toFixed(1);
  const shift = Object.keys(gasValues).indexOf(gas);
  const points = chartPatterns[period].map((point, index) => {
    const ppm = Math.max(
      0.1,
      value +
        (point - 12) * Math.max(0.025, value * 0.022) +
        (index === 23 ? 0 : Math.sin(index + shift) * value * 0.04),
    );
    return [(index / 23) * 420, 140 - (ppm / 30) * 130];
  });
  transitionChart($("#chart-line"), $("#chart-area"), points);
  $("#gas-chart").setAttribute(
    "aria-label",
    `${language === "ru" ? "Демонстрационный тренд" : "Illustrative trend"} ${gas}, ${period === "24" ? "24 hours" : period + " days"}, ${value.toFixed(1)} ppm`,
  );
  const labels =
    period === "24"
      ? ["00:00", "12:00", "23:59"]
      : period === "7"
        ? ["Day 1", "Day 4", "Day 7"]
        : ["Day 1", "Day 15", "Day 30"];
  ["#axis-start", "#axis-mid", "#axis-end"].forEach((id, index) => {
    $(id).textContent = labels[index].replace(
      "Day",
      language === "ru" ? "День" : "Day",
    );
  });
}
$$("[data-gas]").forEach((button) =>
  button.addEventListener("click", () => {
    gas = button.dataset.gas;
    $$("[data-gas]").forEach((item) => {
      item.classList.toggle("selected", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    });
    updateChart();
  }),
);
$$("[data-period]").forEach((button) =>
  button.addEventListener("click", () => {
    period = button.dataset.period;
    $$("[data-period]").forEach((item) => {
      item.classList.toggle("selected", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    });
    updateChart();
  }),
);
$("#language").addEventListener("click", updateChart);
updateChart();

function information(title, paragraphs, rows = []) {
  $("#information-title").textContent = title;
  const content = $("#information-content");
  content.replaceChildren();
  for (const text of paragraphs) {
    const p = document.createElement("p");
    p.textContent = text;
    content.append(p);
  }
  if (rows.length) {
    const table = document.createElement("table");
    const body = document.createElement("tbody");
    for (const row of rows) {
      const tr = document.createElement("tr");
      for (const value of row) {
        const td = document.createElement("td");
        td.textContent = value;
        tr.append(td);
      }
      body.append(tr);
    }
    table.append(body);
    content.append(table);
  }
  openDialog(informationDialog);
}
$("#specs-button").addEventListener("click", () => {
  const ru = language === "ru";
  information(
    ru ? "Технический обзор Laser DGA" : "Laser DGA technical overview",
    [
      ru
        ? "Сводка по материалам laser-dga.com. Комплектацию, диапазоны и пределы обнаружения необходимо уточнить у производителя."
        : "Overview based on laser-dga.com. Confirm configurations, measurement ranges and detection limits with the manufacturer.",
    ],
    [
      [ru ? "Газы" : "Target gases", "CO, CO₂, CH₄, C₂H₂, C₂H₄, C₂H₆"],
      [ru ? "Влага" : "Moisture", "H₂O"],
      [ru ? "Измерение" : "Measurement", "TDLAS"],
      [
        ru ? "Экстракция" : "Extraction",
        ru
          ? "Вакуумная, не зависит от типа масла"
          : "Vacuum extraction, independent of oil type",
      ],
      [
        ru ? "Калибровка" : "Calibration",
        ru ? "Встроенный опорный канал" : "Built-in reference channel",
      ],
      [
        ru ? "Расходные газы" : "Consumable gases",
        ru ? "Не требуются" : "No carrier or calibration gas required",
      ],
      [
        ru ? "Подключение" : "Transformer coverage",
        ru
          ? "До трёх трансформаторов на анализатор"
          : "Up to three transformers per analyzer",
      ],
      [ru ? "Диагностика" : "Diagnostics", "TCIM MAYAK"],
    ],
  );
});
$("#privacy-button").addEventListener("click", () =>
  information(
    language === "ru" ? "Конфиденциальность демоверсии" : "Demo privacy",
    language === "ru"
      ? [
          "Сайт не использует аналитику, рекламные трекеры, cookies или локальное хранилище. Изображения и шрифты загружаются с этого же сайта.",
          "Поля формы обрабатываются только в памяти браузера и очищаются при закрытии окна. Кнопка «Открыть почту» передаёт подготовленный текст вашему почтовому приложению. Письмо отправляете вы самостоятельно. Если приложение не открылось, скачайте текст и напишите на market@laser-dga.com.",
          "При размещении на GitHub Pages хостинг может сохранять технические журналы, в том числе IP-адрес. Обработка этих данных регулируется политикой GitHub. Это описание поведения демоверсии, а не утверждённая политика компании.",
        ]
      : [
          "This demo uses no analytics, advertising trackers, cookies or local storage. Images and fonts are served from the same origin.",
          "Form fields are processed in browser memory only and cleared when the dialog closes. “Open email app” passes the prepared text to your email application. You review and send the email yourself. If no email app opens, download the text and email market@laser-dga.com.",
          "When hosted on GitHub Pages, the hosting provider may retain technical logs, including IP addresses, under GitHub’s privacy policy. This describes the demo’s behavior and is not an approved company privacy policy.",
        ],
  ),
);

if (new URLSearchParams(location.search).get("lang") === "ru")
  $("#language").click();
initializeMotion();
