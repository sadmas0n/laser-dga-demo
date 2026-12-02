import React from "react";
import { createRoot } from "react-dom/client";
import Component from "@/components/ui/saa-s-template";
import { mayakContent } from "./mayak-content";

type Locale = "en" | "ru";
type ImageItem = {
  name: string;
  caption: string;
  width: number;
  height: number;
};
function App() {
  const [locale, setLocale] = React.useState<Locale>(
    new URLSearchParams(location.search).get("lang") === "ru" ? "ru" : "en",
  );
  const [zoom, setZoom] = React.useState<ImageItem | null>(null);
  const dialog = React.useRef<HTMLDialogElement>(null);
  const c = mayakContent[locale];
  React.useEffect(() => {
    document.documentElement.lang = locale;
    document.title = `TCIM MAYAK — Laser DGA`;
  }, [locale]);
  React.useEffect(() => {
    if (zoom) {
      dialog.current?.showModal();
      document.body.classList.add("lightbox-open");
    } else document.body.classList.remove("lightbox-open");
    return () => document.body.classList.remove("lightbox-open");
  }, [zoom]);
  const home = `./index.html${locale === "ru" ? "?lang=ru" : ""}`;
  const links = [
    { label: c.home, href: home },
    { label: c.technology, href: `${home}#technology` },
    { label: c.about, href: `${home}#about` },
    { label: c.contacts, href: `${home}#contact` },
    { label: "TCIM MAYAK", href: "./tcim-mayak.html", active: true },
  ];
  const figure = (
    name: string,
    caption: string,
    width: number,
    height: number,
  ) => (
    <figure className="mayak-figure my-9">
      <button
        type="button"
        className="group block w-full cursor-zoom-in rounded-lg border border-neutral-200 bg-white p-2 text-left transition-colors hover:border-neutral-400 sm:p-4"
        onClick={() => setZoom({ name, caption, width, height })}
        aria-label={`${c.imageOpen}: ${caption}`}
      >
        <img
          src={`./assets/mayak/${name}.webp`}
          alt={caption}
          width={width}
          height={height}
          loading="lazy"
          className="h-auto w-full rounded grayscale"
        />
      </button>
      <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-sm leading-6 text-neutral-600">
        <span>{caption}</span>
        <span>{c.imageOpen}</span>
      </figcaption>
    </figure>
  );
  const bulletList = (items: readonly string[]) => (
    <ul className="mayak-list mt-6 space-y-3">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
  const sectionLinks = [
    [c.responseLabel, "response"],
    [c.requirementsLabel, "requirements"],
    [c.offlineLabel, "offline"],
    [c.predictionLabel, "prediction"],
    [c.combinationLabel, "combination"],
  ];
  return (
    <>
      <a className="react-skip" href="#response">
        {locale === "ru" ? "Перейти к содержимому" : "Skip to content"}
      </a>
      <main id="main">
        <Component
          config={{
            brand: true,
            locale,
            onLocaleChange: () =>
              setLocale((value) => (value === "en" ? "ru" : "en")),
            links,
            title: (
              <>
                TCIM <span className="text-[#ff6268]">MAYAK</span>
              </>
            ),
            description: c.intro,
            announcement: c.label,
            action: { label: c.action, href: "#response" },
            secondaryAction: { label: c.talk, href: "#contact" },
            image: "./assets/mayak/overview.webp",
            imageAlt: c.overviewCaption,
            imageCaption: c.overviewCaption,
            glow: false,
            beforeImage: (
              <div id="advantages" className="mb-16 w-full max-w-5xl text-left">
                <p className="mb-7 max-w-3xl text-base leading-7 text-neutral-300">
                  {c.benefitsIntro}
                </p>
                <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
                  {c.benefits.map(([title, text]) => (
                    <div
                      key={title}
                      className="border-t border-neutral-700 pt-5"
                    >
                      <h2 className="mb-2 text-lg font-medium text-white">
                        {title}
                      </h2>
                      <p className="text-sm leading-6 text-neutral-300">
                        {text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ),
          }}
        />
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 lg:px-8 lg:py-20">
          <aside>
            <nav
              className="mayak-toc lg:sticky lg:top-28"
              aria-label={c.contents}
            >
              <p className="mb-4 text-sm font-semibold text-neutral-900">
                {c.contents}
              </p>
              <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
                {sectionLinks.map(([label, id]) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="block rounded border border-neutral-200 px-3 py-3 text-sm text-neutral-600 hover:border-[#c51b25] hover:text-[#a4141d] lg:border-0 lg:pl-0"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
          <div className="mayak-article min-w-0">
            <section id="response" className="mayak-section">
              <h2>{c.response}</h2>
              <p>{c.responseText}</p>
              {bulletList(c.responseFeatures)}
              <div className="my-10 grid gap-0 border-y border-neutral-200 sm:grid-cols-2">
                {c.questions.map((question) => (
                  <p
                    className="border-b border-neutral-200 py-5 text-lg font-medium text-neutral-900 last:border-b-0 sm:odd:pr-5"
                    key={question}
                  >
                    {question}
                  </p>
                ))}
              </div>
            </section>
            <section id="requirements" className="mayak-section">
              <h2>{c.requirements}</h2>
              {bulletList(c.requirementsList)}
              {figure("diagnostics", c.diagnosticsCaption, 776, 372)}
              <p>{c.recommendationsText}</p>
              {figure("recommendations", c.recommendationsCaption, 706, 101)}
            </section>
            <section id="offline" className="mayak-section">
              <h2>{c.offline}</h2>
              <p>{c.offlineIntro}</p>
              {bulletList(c.offlineList)}
              {c.offlineParagraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </section>
            <section id="prediction" className="mayak-section">
              <h2>{c.prediction}</h2>
              <div className="my-8 border-l-2 border-[#c51b25] pl-6">
                <p className="prediction-value text-4xl font-medium tracking-tight text-[#c51b25] md:text-5xl">
                  {c.predictionValue}
                </p>
                <p className="text-sm text-neutral-600">{c.predictionNote}</p>
              </div>
              <p>{c.predictionText}</p>
              {figure("prediction", c.predictionCaption, 959, 634)}
            </section>
            <section id="combination" className="mayak-section">
              <h2>{c.combination}</h2>
              <p>{c.combinationText}</p>
              <div className="my-8 grid gap-8 sm:grid-cols-2">
                <div className="border-t-2 border-neutral-900 pt-5">
                  <h3 className="text-xl font-medium">{c.offlineMonitoring}</h3>
                  {bulletList(c.offlineItems)}
                </div>
                <div className="border-t-2 border-[#c51b25] pt-5">
                  <h3 className="text-xl font-medium">{c.onlineMonitoring}</h3>
                  {bulletList(c.onlineItems)}
                </div>
              </div>
              {figure("integration", c.integrationCaption, 1600, 728)}
            </section>
          </div>
        </div>
        <section id="contact" className="bg-[#121214] px-5 py-16 text-white">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-9 lg:flex-row lg:px-8">
            <div>
              <p className="mb-4 text-sm text-neutral-300">
                Laser DGA / TCIM MAYAK
              </p>
              <h2 className="max-w-2xl text-3xl leading-tight font-medium tracking-tight md:text-4xl">
                {c.contactTitle}
              </h2>
            </div>
            <address className="flex flex-col gap-3 text-base not-italic">
              <span className="text-neutral-300">{c.contactText}</span>
              <a href="tel:+358415820416">+358 (41) 582 0416</a>
              <a
                href="mailto:market@laser-dga.com"
                className="text-white underline decoration-[#e31b23] underline-offset-8"
              >
                market@laser-dga.com
              </a>
            </address>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-5 py-8 text-sm text-neutral-600 lg:px-8">
        <span>© 2026 Laser DGA. {c.concept}.</span>
        <div className="flex flex-wrap gap-5">
          <a href={home}>{c.back}</a>
          <a
            href="https://laser-dga.com/tcim-mayak/"
            target="_blank"
            rel="noopener noreferrer"
          >
            {c.original}
          </a>
        </div>
      </footer>
      <dialog
        ref={dialog}
        className="mayak-lightbox"
        aria-label={zoom?.caption ?? c.imageOpen}
        onClose={() => setZoom(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Tab") {
            event.preventDefault();
            dialog.current?.querySelector("button")?.focus();
          }
        }}
      >
        <button
          type="button"
          className="mb-4 ml-auto flex min-h-11 items-center gap-2 px-2 text-sm"
          onClick={() => dialog.current?.close()}
        >
          {c.imageClose}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            stroke="currentColor"
            fill="none"
            aria-hidden="true"
          >
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
        {zoom && (
          <>
            <img
              src={`./assets/mayak/${zoom.name}.webp`}
              alt={zoom.caption}
              width={zoom.width}
              height={zoom.height}
              className="h-auto w-full grayscale"
            />
            <p className="mt-4 text-sm leading-6 text-neutral-600">
              {zoom.caption}
            </p>
          </>
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("mayak-app")!).render(<App />);
