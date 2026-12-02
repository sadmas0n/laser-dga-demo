"use client";
import React from "react";
import { createRoot } from "react-dom/client";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useAnimate,
  useReducedMotion,
} from "motion/react";
import { motionTokens as m, springs } from "@/lib/motion-tokens";
import { Navigation } from "@/components/ui/saa-s-template";
import { siteLinks } from "./site-navigation";

const proposals = [
  [
    "Первый экран",
    "Главная",
    "Заголовок, описание и фотография появляются последовательно. Смещение 16 px, без пружинного отскока.",
    "0,8 с",
  ],
  [
    "Появление разделов",
    "Все страницы",
    "Раздел появляется один раз при прокрутке. Карточки идут с интервалом 75 мс, без повторного исчезновения.",
    "0,8 с",
  ],
  [
    "Кнопки",
    "Все страницы",
    "Небольшой подъём при наведении и мягкое нажатие. На телефоне остаётся только отклик на касание.",
    "Мягкая пружина",
  ],
  [
    "Активный раздел меню",
    "Общее меню",
    "Красная линия плавно отмечает выбранный раздел. Само меню остаётся неподвижным.",
    "0,22 с",
  ],
  [
    "Мобильное меню",
    "Телефоны и планшеты",
    "Панель мягко проявляется, пункты идут по порядку. Повторное нажатие прерывает движение без скачка.",
    "0,45 с",
  ],
  [
    "Блок метрик",
    "Главная и сводки",
    "Значения появляются вместе с подписями. Числа не отсчитываются от нуля: содержание данных остаётся стабильным.",
    "0,8 с",
  ],
  [
    "Построение графика",
    "Главная",
    "Линия один раз прорисовывается слева направо, после неё появляется маркер. Измерения на изображениях остаются статичными.",
    "1,15 с",
  ],
  [
    "Переключение газа",
    "Интерактивный график",
    "Линия и значение плавно переходят к выбранному демонстрационному ряду. Новое нажатие сразу меняет цель.",
    "0,45 с",
  ],
  [
    "Раскрытие пояснений",
    "Технология и справка",
    "Плавная смена текста и значка. Буквы не растягиваются, соседние блоки не дёргаются.",
    "0,22–0,45 с",
  ],
  [
    "Просмотр изображения",
    "Графики и фотографии",
    "Мягкое появление рамки просмотра; увеличение и возврат без резкого скачка. Здесь показан макет перехода.",
    "0,45 с",
  ],
  [
    "Подготовленное письмо",
    "Контакты",
    "Спокойное появление подтверждения подготовки черновика. Это не сообщение об отправке письма.",
    "0,45 с",
  ],
  [
    "Смена страницы и языка",
    "Все страницы",
    "Короткое затухание предыдущего содержания, затем проявление нового. Навигация не задерживается ради эффекта.",
    "0,22 + 0,45 с",
  ],
] as const;
type Settings = { speed: number; reduced: boolean };
const SettingsContext = React.createContext<Settings>({
  speed: 1,
  reduced: false,
});
function useSettings() {
  const c = React.useContext(SettingsContext);
  return {
    ...c,
    distance: c.reduced ? 0 : m.distance.md,
    transition: (key: keyof typeof m.duration = "normal") => ({
      duration: c.reduced ? m.duration.fallback : m.duration[key] / c.speed,
      ease: m.easing.smooth,
    }),
  };
}

function HeroSample({ run }: { run: number }) {
  const [scope, animate] = useAnimate();
  const s = useSettings();
  React.useEffect(() => {
    if (!run) return;
    const controls = animate([
      ["h3", { opacity: [0, 1], y: [s.distance, 0] }, s.transition("slow")],
      [
        "p",
        { opacity: [0, 1], y: [s.distance, 0] },
        { ...s.transition("slow"), at: m.stagger },
      ],
      [
        "img",
        { opacity: [0, 1], scale: [s.reduced ? 1 : m.scale.enter, 1] },
        { ...s.transition("slow"), at: m.stagger * 2 },
      ],
    ]);
    return () => controls.stop();
  }, [run, animate, s.reduced, s.speed]);
  return (
    <div ref={scope} className="sample-hero">
      <h3>
        A clearer view.
        <br />
        <span>A stronger grid.</span>
      </h3>
      <p>Laser DGA · точные измерения</p>
      <img src="./assets/substation-640.webp" alt="Подстанция" />
    </div>
  );
}
const a = "M10 105 L50 88 L90 95 L130 63 L170 72 L210 43 L250 54 L290 26";
const b = "M10 100 L50 102 L90 76 L130 81 L170 55 L210 63 L250 28 L290 39";
function Chart({ draw = false, run }: { draw?: boolean; run: number }) {
  const s = useSettings();
  const [second, setSecond] = React.useState(run % 2 === 1);
  return (
    <div className="sample-chart">
      <div className="sample-chart-label">
        <span>{second ? "CO₂" : "CH₄"}</span>
        <AnimatePresence mode="wait">
          <motion.strong
            key={String(second)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={s.transition("fast")}
          >
            {second ? "24.7" : "12.4"} <small>ppm</small>
          </motion.strong>
        </AnimatePresence>
      </div>
      <svg
        viewBox="0 0 300 130"
        role="img"
        aria-label="Демонстрационные кривые, не измерения"
      >
        <path d="M10 25H290M10 65H290M10 105H290" className="preview-grid" />
        <motion.path
          initial={draw && run ? { pathLength: 0 } : false}
          animate={{ d: second ? b : a, pathLength: 1 }}
          exit={{ opacity: 0 }}
          transition={s.transition(draw ? "crawl" : "normal")}
          className={second ? "preview-line violet" : "preview-line blue"}
        />
        <motion.circle
          cx="290"
          cy={second ? 39 : 26}
          r="4"
          fill={second ? "#6848ac" : "#1769aa"}
          initial={draw && run ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            ...s.transition("fast"),
            delay: draw && run && !s.reduced ? m.duration.crawl / s.speed : 0,
          }}
        />
      </svg>
      <p className="sample-note">Иллюстративные данные</p>
      {!draw && (
        <div className="sample-switch">
          <button onClick={() => setSecond(false)} aria-pressed={!second}>
            CH₄
          </button>
          <button onClick={() => setSecond(true)} aria-pressed={second}>
            CO₂
          </button>
        </div>
      )}
    </div>
  );
}
function Sample({ index, run }: { index: number; run: number }) {
  const s = useSettings();
  const [active, setActive] = React.useState(run % 3);
  const [open, setOpen] = React.useState(run > 0);
  const [zoom, setZoom] = React.useState(false);
  const [language, setLanguage] = React.useState(run % 2 === 1);
  const entry = { opacity: 0, y: s.distance };
  const rest = { opacity: 1, y: 0 };
  const leave = { opacity: 0, y: -s.distance };
  if (index === 0) return <HeroSample run={run} />;
  if (index === 1)
    return (
      <div className="sample-three">
        {["Измерение", "Диагностика", "Решение"].map((text, i) => (
          <motion.div
            key={text}
            initial={run ? entry : false}
            animate={rest}
            exit={leave}
            transition={{
              ...s.transition("slow"),
              delay: s.reduced ? 0 : m.stagger * i,
            }}
          >
            <span className={`sample-square color-${i}`} />
            <h3>{text}</h3>
            <p>Появление в области просмотра</p>
          </motion.div>
        ))}
      </div>
    );
  if (index === 2)
    return (
      <div className="sample-center">
        <motion.button
          className="sample-cta"
          initial={false}
          animate={
            run && !s.reduced
              ? { scale: [1, m.scale.hover, m.scale.press, 1] }
              : { scale: 1 }
          }
          whileHover={
            s.reduced ? {} : { y: -m.distance.xs, scale: m.scale.hover }
          }
          whileTap={s.reduced ? {} : { scale: m.scale.press }}
          transition={run ? s.transition("slow") : springs.snappy}
          onClick={() => setOpen(!open)}
        >
          {open ? "Нажатие принято" : "Contact the team"}
        </motion.button>
        <p className="sample-note">Наведите курсор или нажмите</p>
      </div>
    );
  if (index === 3)
    return (
      <div className="sample-center">
        <div className="sample-nav">
          {["Laser DGA", "Technology", "About us"].map((text, i) => (
            <button
              key={text}
              onClick={() => setActive(i)}
              aria-pressed={active === i}
            >
              {text}
              <motion.span
                initial={run ? { scaleX: 0 } : false}
                animate={{ scaleX: active === i ? 1 : 0 }}
                transition={s.transition("fast")}
              />
            </button>
          ))}
        </div>
        <p className="sample-note">Нажмите на другой раздел</p>
      </div>
    );
  if (index === 4)
    return (
      <div className="sample-menu">
        <button
          className="sample-menu-toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          LASER DGA{" "}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <motion.path
              animate={{ d: open ? "M5 5 L19 19" : "M4 8 L20 8" }}
              transition={s.transition("fast")}
            />
            <motion.path
              animate={{ d: open ? "M5 19 L19 5" : "M4 16 L20 16" }}
              transition={s.transition("fast")}
            />
          </svg>
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: s.reduced ? 0 : -m.distance.sm }}
              animate={rest}
              exit={{ opacity: 0, y: s.reduced ? 0 : -m.distance.sm }}
              transition={s.transition()}
            >
              {["Technology", "About us", "Contacts"].map((v, i) => (
                <motion.p
                  key={v}
                  initial={entry}
                  animate={rest}
                  exit={leave}
                  transition={{
                    ...s.transition(),
                    delay: s.reduced ? 0 : m.stagger * i,
                  }}
                >
                  {v}
                </motion.p>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  if (index === 5)
    return (
      <div className="sample-metrics">
        {[
          ["6 + H₂O", "Газы и влага"],
          ["3", "Трансформатора"],
          ["24/7", "Мониторинг"],
        ].map(([value, label], i) => (
          <motion.div
            key={value}
            initial={run ? entry : false}
            animate={rest}
            exit={leave}
            transition={{
              ...s.transition("slow"),
              delay: s.reduced ? 0 : m.stagger * i,
            }}
            className={`metric-color-${i}`}
          >
            <strong>{value}</strong>
            <p>{label}</p>
          </motion.div>
        ))}
      </div>
    );
  if (index === 6 || index === 7) return <Chart draw={index === 6} run={run} />;
  if (index === 8)
    return (
      <div className="sample-accordion">
        <button onClick={() => setOpen(!open)} aria-expanded={open}>
          Как работает TDLAS?
          <motion.span
            animate={{ rotate: s.reduced ? 0 : open ? 45 : 0 }}
            transition={s.transition("fast")}
          >
            +
          </motion.span>
        </button>
        <div className="sample-copy-space">
          <AnimatePresence mode="wait">
            {open && (
              <motion.p
                key="explanation"
                initial={entry}
                animate={rest}
                exit={leave}
                transition={s.transition()}
              >
                Лазер считывает линии поглощения молекул и помогает определить
                концентрацию газа.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  if (index === 9)
    return (
      <div className="sample-inspector">
        <button onClick={() => setOpen(!open)}>
          {open ? "Закрыть пример" : "Открыть пример"}
        </button>
        <div className="sample-inspector-frame">
          <AnimatePresence mode="wait">
            {open ? (
              <motion.div
                key="large"
                initial={{ opacity: 0, scale: s.reduced ? 1 : m.scale.enter }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: s.reduced ? 1 : m.scale.enter }}
                transition={s.transition()}
              >
                <motion.img
                  src="./assets/pages/about-3.webp"
                  alt="Сравнение результатов Laser DGA"
                  animate={{ scale: s.reduced ? 1 : zoom ? m.scale.detail : 1 }}
                  transition={s.transition()}
                  onClick={() => setZoom(!zoom)}
                />
                <button onClick={() => setZoom(!zoom)}>
                  {zoom ? "Вписать" : "Увеличить"}
                </button>
              </motion.div>
            ) : (
              <motion.p
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={s.transition("fast")}
              >
                Просмотр графика
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  if (index === 10)
    return (
      <div className="sample-center">
        <button className="sample-cta" onClick={() => setOpen(!open)}>
          Подготовить черновик
        </button>
        <div className="sample-copy-space">
          <AnimatePresence mode="wait">
            {open && (
              <motion.div
                key="ready"
                className="sample-ready"
                initial={entry}
                animate={rest}
                exit={leave}
                transition={s.transition()}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <motion.path
                    d="M4 12 L9 17 L20 6"
                    initial={{ pathLength: s.reduced ? 1 : 0 }}
                    animate={{ pathLength: 1 }}
                    transition={s.transition()}
                  />
                </svg>
                <span>Черновик готов к проверке</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  return (
    <div className="sample-language">
      <button onClick={() => setLanguage(!language)}>EN / RU</button>
      <AnimatePresence mode="wait">
        <motion.div
          key={String(language)}
          initial={{ opacity: 0, y: s.reduced ? 0 : m.distance.sm }}
          animate={rest}
          exit={{ opacity: 0, y: s.reduced ? 0 : -m.distance.sm }}
          transition={s.transition()}
        >
          <h3>{language ? "Ясная картина." : "A clearer view."}</h3>
          <p>
            {language
              ? "Точная диагностика трансформатора."
              : "Precise transformer diagnostics."}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function App() {
  const systemReduced = useReducedMotion();
  const [safe, setSafe] = React.useState(false);
  const [speed, setSpeed] = React.useState(1);
  const [runs, setRuns] = React.useState<number[]>(proposals.map(() => 0));
  const [decisions, setDecisions] = React.useState<Record<number, string>>(() =>
    Object.fromEntries(
      proposals.map((_, i) => [
        i,
        [4, 9].includes(i) ? "нужны правки" : "подходит",
      ]),
    ),
  );
  const [visible, setVisible] = React.useState(true);
  React.useEffect(() => {
    document.documentElement.lang = "ru";
    const update = () => setVisible(document.visibilityState !== "hidden");
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  const reduced = !!systemReduced || safe;
  const report = proposals
    .map(
      (p, i) =>
        `${String(i + 1).padStart(2, "0")}. ${p[0]} — ${decisions[i] ?? "не рассмотрено"}`,
    )
    .join("\n");
  const download = () => {
    const url = URL.createObjectURL(
      new Blob(["Анимации Laser DGA\n\n" + report], {
        type: "text/plain;charset=utf-8",
      }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "laser-dga-motion-review.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <MotionConfig reducedMotion={reduced ? "always" : "user"}>
      <SettingsContext.Provider value={{ speed, reduced }}>
        <Navigation
          config={{
            locale: "ru",
            links: siteLinks("ru"),
            onLocaleChange: () => location.assign("./index.html"),
          }}
        />
        <main className="motion-review">
          <header className="motion-review-intro">
            <p className="review-eyebrow">LASER DGA · НА УТВЕРЖДЕНИЕ</p>
            <h1>
              Плавность, которую
              <br />
              можно оценить.
            </h1>
            <p>
              12 отдельных примеров для всех типов взаимодействий сайта. Каждый
              запускается кнопкой «Показать». По вашему списку внедрены 10
              утверждённых эффектов. №05 и №10 ожидают уточнения правок.
            </p>
            <div className="review-settings">
              <label>
                Скорость
                <select
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                >
                  <option value={1}>Обычная</option>
                  <option value={0.5}>Замедленная · 0,5×</option>
                </select>
              </label>
              <label className="review-checkbox">
                <input
                  type="checkbox"
                  checked={safe}
                  onChange={(e) => setSafe(e.target.checked)}
                />
                Уменьшить движение
              </label>
            </div>
            {systemReduced && (
              <p className="review-reduced">
                В системе включено уменьшение движения. Показываются короткие
                проявления без перемещений.
              </p>
            )}
          </header>
          <div className="motion-review-grid">
            {proposals.map(([title, where, description, duration], i) => (
              <article
                className="motion-review-card"
                key={title}
                id={`motion-${String(i + 1).padStart(2, "0")}`}
              >
                <div className="review-card-heading">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h2>{title}</h2>
                    <p>
                      {where} · {duration}
                    </p>
                  </div>
                </div>
                <p className="review-description">{description}</p>
                <div className="motion-review-stage" data-example={i + 1}>
                  {visible ? (
                    <Sample key={runs[i]} index={i} run={runs[i]} />
                  ) : (
                    <p>Просмотр приостановлен</p>
                  )}
                </div>
                <div className="review-card-actions">
                  <button
                    className="review-replay"
                    onClick={() =>
                      setRuns((r) =>
                        r.map((v, index) => (index === i ? v + 1 : v)),
                      )
                    }
                  >
                    Показать <span className="sr-only">пример {i + 1}</span>
                  </button>
                  <button
                    aria-pressed={decisions[i] === "подходит"}
                    onClick={() =>
                      setDecisions((d) => ({ ...d, [i]: "подходит" }))
                    }
                  >
                    Подходит
                  </button>
                  <button
                    aria-pressed={decisions[i] === "нужны правки"}
                    onClick={() =>
                      setDecisions((d) => ({ ...d, [i]: "нужны правки" }))
                    }
                  >
                    Нужны правки
                  </button>
                </div>
              </article>
            ))}
          </div>
          <section
            className="review-summary"
            aria-labelledby="review-summary-title"
          >
            <h2 id="review-summary-title">Ваш выбор</h2>
            <p>
              Отметки остаются только на этой странице до её закрытия. Скачайте
              список или пришлите номера в чат: например, «1–8 подходят, 9
              медленнее, 10–12 убрать».
            </p>
            <p aria-live="polite">
              Рассмотрено: {Object.keys(decisions).length} из 12
            </p>
            <button className="review-replay" onClick={download}>
              Скачать список решений
            </button>
            <a href="./index.html?lang=ru">Вернуться на сайт</a>
          </section>
        </main>
      </SettingsContext.Provider>
    </MotionConfig>
  );
}
createRoot(document.getElementById("motion-review-app")!).render(<App />);
