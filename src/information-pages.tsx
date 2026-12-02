import React from "react";
import { createRoot } from "react-dom/client";
import { DataFigure } from "@/components/ui/data-figure";
import { MeasurementSummary } from "@/components/ui/measurement-summary";
import { Navigation } from "@/components/ui/saa-s-template";
import { type Locale, pageHref, siteLinks } from "./site-navigation";

const initialLocale: Locale =
  new URLSearchParams(location.search).get("lang") === "ru" ? "ru" : "en";
const page = document.body.dataset.page as "technology" | "about" | "contacts";
const sources = {
  technology: "https://laser-dga.com/technology/",
  about: "https://laser-dga.com/laser-sense-dga/",
  contacts: "https://laser-dga.com/contact/",
};
const titles = {
  en: { technology: "Technology", about: "About us", contacts: "Contact us" },
  ru: {
    technology: "Технология",
    about: "О нас",
    contacts: "Свяжитесь с нами",
  },
};

function Figure({
  name,
  caption,
  ru,
}: {
  name: string;
  caption: string;
  ru: boolean;
}) {
  return (
    <DataFigure
      src={`./assets/pages/${name}.webp`}
      caption={caption}
      className="information-figure"
      ru={ru}
    />
  );
}
function Section({
  title,
  children,
  id,
}: {
  title: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section className="information-section" id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Technology({ ru }: { ru: boolean }) {
  const features = ru
    ? [
        [
          "Без перекрёстной чувствительности",
          "Узкополосный перестраиваемый лазер обеспечивает высокую селективность. Выбор линий поглощения позволяет исключить влияние других газов на измерение.",
        ],
        [
          "Высокая чувствительность",
          "Специальная многоходовая оптическая ячейка с большим оптическим путём обеспечивает чувствительность на уровне ppm и ниже.",
        ],
        [
          "Самокалибровка",
          "Диапазон перестройки лазера может немного изменяться с годами. Встроенный опорный канал стабилизирует длину волны и обеспечивает самокалибровку.",
        ],
        [
          "Без расходных материалов",
          "Не нужны калибровочные газы, газы-носители и химические вещества.",
        ],
        [
          "Низкая стоимость владения",
          "Лазерная система объединяет селективные измерения с работой без расходных материалов.",
        ],
      ]
    : [
        [
          "No cross sensitivities",
          "The narrow-band tunable laser source ensures high selectivity for the measured gas. By choosing the absorption lines, other gases have no influence on the measurement.",
        ],
        [
          "High sensitivity",
          "The specially designed long-distance multipass cell provides sensitivity at ppm and sub-ppm levels.",
        ],
        [
          "Self-calibrated",
          "The laser tuning range can slightly degrade over the years. The built-in reference channel acts as a wavelength locker, allowing the TDLAS system to self-calibrate.",
        ],
        [
          "Operation without consumables",
          "No calibration gas, carrier gas or chemical substances are required.",
        ],
        [
          "Low cost of ownership",
          "Selective laser measurement and operation without consumables help keep ownership costs low.",
        ],
      ];
  return (
    <>
      <Section
        title={
          ru
            ? "Инфракрасная молекулярная спектроскопия"
            : "Infrared (IR) molecular spectroscopy"
        }
        id="infrared"
      >
        <p>
          {ru
            ? "Молекулы могут находиться в различных возбуждённых состояниях: растягиваться вдоль связей, колебаться относительно центра масс и вращаться вокруг одной из осей. Подобно растягивающейся пружине, эти возбуждения запасают энергию. Энергия многих таких состояний соответствует инфракрасным длинам волн. Они характерны для конкретной молекулы и могут служить её спектральным «отпечатком» для идентификации."
            : "Molecules can be in different excited states: they can stretch along their bonds, vibrate around their center of mass, and rotate around one of their axes. Like a stretching spring, these excitations store energy. The energy of many of these excitations corresponds to infrared (IR) wavelengths. These wavelengths are characteristic of a specific molecule, so we can use them as fingerprints to identify molecules."}
        </p>
        <Figure
          ru={ru}
          name="technology-1"
          caption={
            ru
              ? "ИК-спектры поглощения различных молекул"
              : "IR absorption spectra for several types of molecules"
          }
        />
      </Section>
      <Section title={ru ? "Технология TDLAS" : "TDLAS technology"} id="tdlas">
        <p>
          {ru
            ? "TDLAS — абсорбционная спектроскопия с перестраиваемым диодным лазером. Метод измеряет зависимость поглощения света от длины волны в газовой среде, состоящей из разных молекул. Длина волны лазера перестраивается по характерным линиям поглощения вещества на пути луча. Поглощение уменьшает интенсивность сигнала; фотодиод регистрирует это изменение, по которому определяется концентрация газа."
            : "TDLAS means tunable diode laser absorption spectroscopy. It measures the wavelength-dependent absorption of light through a gas medium composed of various types of molecules. The emission wavelength is tuned over a species’ characteristic absorption lines along the laser beam path. Absorption reduces the measured signal intensity; a photodiode detects this change, which is then used to determine the gas concentration."}
        </p>
        <Figure
          ru={ru}
          name="technology-2"
          caption={
            ru
              ? "Принцип измерения концентрации газа методом TDLAS"
              : "How TDLAS measures gas concentration"
          }
        />
      </Section>
      <Section
        title={ru ? "Ключевые особенности TDLAS" : "TDLAS key features"}
        id="features"
      >
        <div className="information-features">
          {features.map(([title, text]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section
        title={
          ru
            ? "Почему TDLAS подходит для DGA"
            : "Why TDLAS is the best solution for DGA"
        }
        id="comparison"
      >
        <p>
          {ru
            ? "Узкая ширина линии лазера в TDLAS значительно меньше ширины линии поглощения, что позволяет измерять отдельные спектральные линии. Распространённые методы DGA — NDIR (недисперсионная инфракрасная спектроскопия) и PAS (фотоакустическая спектроскопия) — используют широкополосные источники света и оптические фильтры. На исходных иллюстрациях показано, как TDLAS и NDIR воспринимают углеводороды."
            : "The narrow linewidth laser used in TDLAS measures individual absorption lines because its linewidth is much smaller than the absorption linewidth. Common DGA spectroscopy methods, such as NDIR (non-dispersive infrared) and PAS (photoacoustic spectroscopy), use broadband light sources narrowed by optical filters. The original illustrations compare how TDLAS and NDIR sense hydrocarbons."}
        </p>
        <div className="information-image-grid">
          <Figure
            ru={ru}
            name="technology-3"
            caption={
              ru
                ? "Узкополосное измерение TDLAS"
                : "Narrow-band TDLAS measurement"
            }
          />
          <Figure
            ru={ru}
            name="technology-4"
            caption={
              ru
                ? "Широкополосное измерение NDIR"
                : "Broadband NDIR measurement"
            }
          />
        </div>
        <p>
          {ru
            ? "NDIR не разрешает тонкую структуру спектра поглощения. Поэтому разделить углеводороды сложнее, хотя в приведённом случае это ещё возможно."
            : "NDIR does not resolve the fine structure of absorption spectra. Separating hydrocarbons from each other is challenging in this case, although it is still possible."}
        </p>
        <p>
          {ru
            ? "В DGA диагностические газы измеряются в присутствии растворённых в масле летучих органических соединений (ЛОС). Трансформаторное масло содержит пропен, пропан, бутан, этаналь, метанол и многие другие вещества. Следующие иллюстрации показывают измерение диагностических углеводородов в присутствии других молекул."
            : "DGA involves measuring diagnostic gases in the presence of volatile organic compounds (VOCs) dissolved in the oil. Transformer oil dissolves species such as propene, propane, butane, ethanal, methanol and many others. These illustrations show how diagnostic hydrocarbons are sensed in the presence of other molecules."}
        </p>
        <div className="information-image-grid">
          <Figure
            ru={ru}
            name="technology-5"
            caption={
              ru
                ? "Спектры диагностических газов и ЛОС"
                : "Spectra of diagnostic gases and VOCs"
            }
          />
          <Figure
            ru={ru}
            name="technology-6"
            caption={
              ru
                ? "Измерение TDLAS в присутствии ЛОС"
                : "TDLAS in the presence of VOCs"
            }
          />
          <Figure
            ru={ru}
            name="technology-7"
            caption={
              ru
                ? "Измерение NDIR в присутствии ЛОС"
                : "NDIR in the presence of VOCs"
            }
          />
        </div>
        <p>
          {ru
            ? "Согласно объяснению на исходном сайте, NDIR не позволяет разделить углеводороды в присутствии ЛОС из-за недостатка информации о тонкой структуре спектра. TDLAS позволяет измерять отдельные линии даже при сильном влиянии ЛОС; оптимальный спектральный диапазон необходимо выбирать тщательно."
            : "As explained on the original site, NDIR cannot separate hydrocarbons in the presence of VOCs because it lacks information about the fine structure of absorption spectra. TDLAS can measure individual absorption lines despite strong VOC interference. The optimum spectral range must be chosen carefully."}
        </p>
      </Section>
    </>
  );
}

function About({ ru }: { ru: boolean }) {
  return (
    <>
      <Section title={ru ? "Команда профессионалов" : "Team of professionals"}>
        <p className="information-kicker">
          {ru ? "С 2023 года" : "Since 2023"}
        </p>
        <p>
          {ru
            ? "Мы начали проектировать Laser DGA в 2020 году. Наша идея заключалась в создании максимально точного и надёжного прибора. В лаборатории мы разрабатывали, испытывали и перерабатывали многочисленные прототипы системы вакуумной экстракции, лазерной электроники и оптики, прежде чем представить Laser DGA."
            : "We started designing Laser DGA in 2020. Our idea was to design the most accurate and robust instrument on the market. We developed, tested and redesigned many prototypes of the vacuum extractor, laser electronics and optical system in our laboratory until we presented Laser DGA."}
        </p>
        <p>
          {ru
            ? "Участники нашей R&D-команды обладают глубокой экспертизой в проектировании оптики и электроники, а также прикладной лазерной спектроскопии. Ранее мы по отдельности участвовали в проектах дистанционного зондирования парниковых газов, TDLAS для европейской миссии ExoMars, квантовой связи «спутник — Земля» и других. В 2020 году мы объединили усилия для разработки Laser DGA."
            : "Our R&D team has deep expertise in optics design, electronics design and applied laser spectroscopy. Members were separately involved in remote sensing of greenhouse gases, TDLAS for the European ExoMars mission, satellite-to-ground quantum communication and other projects. We joined our efforts as a team to develop Laser DGA in 2020."}
        </p>
        <Figure
          ru={ru}
          name="about-1"
          caption={
            ru
              ? "Лазерная оптика — иллюстрация с исходного сайта"
              : "Laser optics — original website illustration"
          }
        />
      </Section>
      <Section
        title={
          ru ? "Пилотные проекты и испытания" : "Pilot projects and testing"
        }
      >
        <p>
          {ru
            ? "Первый пилотный проект работает на трансформаторе подстанции 500 кВ. На исходном сайте также сообщается о выпуске первой небольшой партии приборов для сертификационных лабораторий и пилотных испытаний."
            : "The first pilot project operates on a transformer at a 500 kV substation. The original website also describes the first small batch being produced and sent to certification laboratories and pilot projects for testing."}
        </p>
        <Figure
          ru={ru}
          name="about-2"
          caption={
            ru
              ? "Материалы Laser DGA о приборе и пилотном проекте"
              : "Laser DGA instrument and pilot project materials"
          }
        />
      </Section>
      <Section title={ru ? "Сравнение результатов" : "Comparison of results"}>
        <Figure
          ru={ru}
          name="about-3"
          caption={
            ru
              ? "Сравнение результатов измерений с исходного сайта"
              : "Measurement results comparison from the original website"
          }
        />
        <MeasurementSummary ru={ru} />
        <p>
          {ru
            ? "Стабильное развитие компании подтверждается участием в международных проектах и выставках. Компания инвестирует в исследования и разработки, предлагая высокотехнологичные решения, включая системы онлайн-мониторинга состояния трансформаторов и другие программно-аппаратные комплексы."
            : "The company’s stable development is supported by participation in international projects and exhibitions. Investment in research and development enables high-tech products, including online transformer condition monitoring systems and other hardware and software systems."}
        </p>
        <Figure
          ru={ru}
          name="about-4"
          caption={
            ru
              ? "Laser DGA для TNB — материалы исходного сайта"
              : "Laser DGA for TNB — original website materials"
          }
        />
      </Section>
      <Section title={ru ? "Видение" : "Vision"}>
        <p>
          {ru
            ? "Парк трансформаторов стареет. Отказы критичны для потребителей и энергокомпаний из-за затрат, а также нештатных и аварийных режимов, которые создают нестабильность в энергосистеме."
            : "The transformer fleet is getting old. Transformer faults are critical for consumers and utilities because of their costs and the abnormal and emergency conditions that create instability in the power system."}
        </p>
      </Section>
      <Section title={ru ? "Идея" : "Idea"}>
        <p>
          {ru
            ? "Анализ растворённых газов (DGA) и измерение влажности трансформаторного масла — ключевые методы оценки состояния силового трансформатора. Идея состоит в применении новой лазерной технологии в оборудовании DGA."
            : "Dissolved gas analysis (DGA) and measurement of moisture in transformer oil are key methods for assessing a power transformer’s condition. The idea is to apply new laser technology to DGA equipment."}
        </p>
      </Section>
      <Section title={ru ? "Современное решение" : "Modern solution"}>
        <p>
          {ru
            ? "Лазерный прибор онлайн-анализа растворённых газов служит источником данных для диагностики. Высокая точность измерений достигается сочетанием диодно-лазерной абсорбционной спектроскопии и вакуумной экстракции газов из масла."
            : "An innovative laser-based online dissolved gas analyzer provides data for diagnostics. High measurement accuracy is achieved through a combination of diode-laser absorption spectroscopy and vacuum extraction of gases from oil."}
        </p>
      </Section>
    </>
  );
}

function Contacts({ ru }: { ru: boolean }) {
  const [draft, setDraft] = React.useState<{
    name: string;
    email: string;
    message: string;
  } | null>(null);
  const form = React.useRef<HTMLFormElement>(null);
  const text = draft
    ? `Name: ${draft.name}\nEmail: ${draft.email}\n\n${draft.message}`
    : "";
  const download = () => {
    const url = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "laser-dga-enquiry.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <>
      <div className="contact-page-grid">
        <Section title={ru ? "Отправить сообщение" : "Send a message"}>
          <p>
            {ru
              ? "Заполните поля ниже, чтобы запросить дополнительную информацию."
              : "Please complete the fields below for more information."}
          </p>
          <form
            ref={form}
            className="contact-page-form"
            onInput={() => setDraft(null)}
            onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              setDraft({
                name: String(data.get("name")).trim(),
                email: String(data.get("email")).trim(),
                message: String(data.get("message")).trim(),
              });
            }}
          >
            <label htmlFor="contact-name">
              {ru ? "Имя" : "Name"}
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                maxLength={100}
                pattern=".*\S.*"
                required
              />
            </label>
            <label htmlFor="contact-email">
              Email
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                required
              />
            </label>
            <label htmlFor="contact-message">
              {ru ? "Сообщение" : "Message"}
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                maxLength={5000}
                required
              />
            </label>
            <p className="contact-page-note">
              {ru
                ? "Демоверсия подготовит письмо для вашей почтовой программы. Данные не сохраняются и не отправляются на сервер сайта."
                : "This demo prepares a message for your email application. Your details are not stored or submitted to the website’s server."}
            </p>
            <button className="information-button" type="submit">
              {ru ? "Подготовить сообщение" : "Prepare message"}
            </button>
            {draft && (
              <section
                className="contact-draft"
                aria-live="polite"
                aria-label={ru ? "Предпросмотр сообщения" : "Message preview"}
              >
                <h3>{ru ? "Проверьте письмо" : "Review your message"}</h3>
                <pre>{text}</pre>
                <a
                  className="information-button"
                  href={`mailto:market@laser-dga.com?subject=${encodeURIComponent("Laser DGA enquiry")}&body=${encodeURIComponent(text)}`}
                >
                  {ru ? "Открыть почтовую программу" : "Open email application"}
                </a>
                <button
                  type="button"
                  className="information-text-button"
                  onClick={download}
                >
                  {ru ? "Скачать текст письма" : "Download message text"}
                </button>
                <button
                  type="button"
                  className="information-text-button"
                  onClick={() => {
                    form.current?.reset();
                    setDraft(null);
                  }}
                >
                  {ru ? "Очистить" : "Clear"}
                </button>
              </section>
            )}
          </form>
        </Section>
        <aside
          className="contact-page-details"
          aria-label={ru ? "Контактные данные" : "Contact details"}
        >
          <a href="mailto:market@laser-dga.com">market@laser-dga.com</a>
          <p>{ru ? "Финляндия, Хельсинки" : "Finland, Helsinki"}</p>
          <a href="tel:+358415820416">+358 (41) 582 0416</a>
        </aside>
      </div>
      <Section title={ru ? "Дилеры по всему миру" : "Dealers worldwide"}>
        <p>
          {ru
            ? "Для получения коммерческого предложения обратитесь в наш региональный офис или свяжитесь с нами."
            : "For a quotation please contact our offices in your region or contact us."}
        </p>
        <Figure
          ru={ru}
          name="contact-1"
          caption={
            ru
              ? "Карта дилеров с оригинальной страницы Contacts. Нажмите, чтобы открыть в полном размере."
              : "Dealer map from the original Contacts page. Open the image to view it at full size."
          }
        />
      </Section>
    </>
  );
}

function App() {
  const [locale, setLocale] = React.useState<Locale>(initialLocale);
  const ru = locale === "ru";
  React.useEffect(() => {
    document.documentElement.lang = locale;
    document.title = `${titles[locale][page]} — Laser DGA`;
    const url = new URL(location.href);
    if (ru) url.searchParams.set("lang", "ru");
    else url.searchParams.delete("lang");
    history.replaceState(null, "", url);
  }, [locale, ru]);
  return (
    <>
      <a className="react-skip" href="#content">
        {ru ? "Перейти к содержимому" : "Skip to content"}
      </a>
      <Navigation
        config={{
          brand: true,
          locale,
          onLocaleChange: () => setLocale(ru ? "en" : "ru"),
          links: siteLinks(locale, page),
          secondaryAction: {
            label: ru ? "Связаться" : "Let’s talk",
            href:
              page === "contacts" ? "#content" : pageHref("contacts", locale),
          },
        }}
      />
      <main className="information-page" id="content">
        <header className="information-intro">
          <a href={pageHref("index", locale)}>{ru ? "Главная" : "Home"}</a>
          <h1>{titles[locale][page]}</h1>
          <p>
            {page === "technology"
              ? ru
                ? "Наука, стоящая за точностью Laser DGA."
                : "The science behind Laser DGA precision."
              : page === "about"
                ? ru
                  ? "Лазерная экспертиза. Решения для энергетики."
                  : "Laser expertise. Solutions for the energy sector."
                : ru
                  ? "Обсудите мониторинг трансформаторов с нашей командой."
                  : "Discuss transformer monitoring with our team."}
          </p>
        </header>
        <div className="information-content">
          {page === "technology" ? (
            <Technology ru={ru} />
          ) : page === "about" ? (
            <About ru={ru} />
          ) : (
            <Contacts ru={ru} />
          )}
        </div>
      </main>
      <footer className="information-footer">
        <div>
          <strong>LASER DGA</strong>
          <p>{ru ? "Финляндия, Хельсинки" : "Finland, Helsinki"}</p>
          <a href="mailto:market@laser-dga.com">market@laser-dga.com</a>
          <a href="tel:+358415820416">+358 (41) 582 0416</a>
        </div>
        <nav aria-label={ru ? "Разделы сайта" : "Site sections"}>
          {siteLinks(locale, page).map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <p>
          © 2026 Laser DGA.{" "}
          {ru
            ? "Демонстрационная концепция сайта."
            : "Website demonstration concept."}
          <br />
          <a href={sources[page]} target="_blank" rel="noopener noreferrer">
            {ru ? "Исходная страница" : "Original page"}
          </a>
        </p>
      </footer>
    </>
  );
}
createRoot(document.getElementById("information-app")!).render(<App />);
