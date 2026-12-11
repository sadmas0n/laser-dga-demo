import React from "react";
import { createRoot } from "react-dom/client";
import { DataFigure } from "@/components/ui/data-figure";
import { MeasurementSummary } from "@/components/ui/measurement-summary";
import FooterSection from "@/components/ui/footer";
import { Navigation } from "@/components/ui/site-navigation";
import { type Locale, pageHref, siteLinks } from "./site-navigation";
import { approvedEnter, stopApprovedMotion } from "./approved-motion.js";
const page = document.body.dataset.page as "technology" | "about" | "contacts";
const sources = {
  technology: "https://laser-dga.com/technology/",
  about: "https://laser-dga.com/laser-sense-dga/",
  contacts: "https://laser-dga.com/contact/",
};
const titles = {
  en: {
    technology: "Technology",
    about: "About us",
    contacts: "Contact us",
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
      src={name === "about-3" ? "./assets/redrawn/results-comparison.svg" : ["technology-1", "technology-3", "technology-4", "technology-5", "technology-6", "technology-7"].includes(name) ? `./assets/redrawn/${name}.svg` : `./assets/pages/${name}.webp`}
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
  const features = [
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
      <Section title={"Infrared (IR) molecular spectroscopy"} id="infrared">
        <p>
          {
            "Molecules can be in different excited states: they can stretch along their bonds, vibrate around their center of mass, and rotate around one of their axes. Like a stretching spring, these excitations store energy. The energy of many of these excitations corresponds to infrared (IR) wavelengths. These wavelengths are characteristic of a specific molecule, so we can use them as fingerprints to identify molecules."
          }
        </p>
        <Figure
          ru={ru}
          name="technology-1"
          caption={"IR absorption spectra for several types of molecules"}
        />
      </Section>
      <Section title={"TDLAS technology"} id="tdlas">
        <p>
          {
            "TDLAS means tunable diode laser absorption spectroscopy. It measures the wavelength-dependent absorption of light through a gas medium composed of various types of molecules. The emission wavelength is tuned over a species’ characteristic absorption lines along the laser beam path. Absorption reduces the measured signal intensity; a photodiode detects this change, which is then used to determine the gas concentration."
          }
        </p>
        <Figure
          ru={ru}
          name="technology-2"
          caption={"How TDLAS measures gas concentration"}
        />
      </Section>
      <Section title={"TDLAS key features"} id="features">
        <div className="information-features">
          {features.map(([title, text]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section title={"Why TDLAS is the best solution for DGA"} id="comparison">
        <p>
          {
            "The narrow linewidth laser used in TDLAS measures individual absorption lines because its linewidth is much smaller than the absorption linewidth. Common DGA spectroscopy methods, such as NDIR (non-dispersive infrared) and PAS (photoacoustic spectroscopy), use broadband light sources narrowed by optical filters. The original illustrations compare how TDLAS and NDIR sense hydrocarbons."
          }
        </p>
        <div className="information-image-grid">
          <Figure
            ru={ru}
            name="technology-3"
            caption={"Narrow-band TDLAS measurement"}
          />
          <Figure
            ru={ru}
            name="technology-4"
            caption={"Broadband NDIR measurement"}
          />
        </div>
        <p>
          {
            "NDIR does not resolve the fine structure of absorption spectra. Separating hydrocarbons from each other is challenging in this case, although it is still possible."
          }
        </p>
        <p>
          {
            "DGA involves measuring diagnostic gases in the presence of volatile organic compounds (VOCs) dissolved in the oil. Transformer oil dissolves species such as propene, propane, butane, ethanal, methanol and many others. These illustrations show how diagnostic hydrocarbons are sensed in the presence of other molecules."
          }
        </p>
        <div className="information-image-grid">
          <Figure
            ru={ru}
            name="technology-5"
            caption={"Spectra of diagnostic gases and VOCs"}
          />
          <Figure
            ru={ru}
            name="technology-6"
            caption={"Broadband NDIR spectra in the presence of VOCs"}
          />
        </div>
        <p>
          {
            "As explained on the original site, NDIR cannot separate hydrocarbons in the presence of VOCs because it lacks information about the fine structure of absorption spectra. TDLAS can measure individual absorption lines despite strong VOC interference. The optimum spectral range must be chosen carefully."
          }
        </p>
        <Figure
          ru={ru}
          name="technology-7"
          caption="Selected spectral range: TDLAS resolves individual absorption lines despite VOC interference"
        />
      </Section>
    </>
  );
}
function About({ ru }: { ru: boolean }) {
  return (
    <>
      <Section title={"Team of professionals"}>
        <p className="information-kicker">{"Since 2023"}</p>
        <p>
          {
            "We started designing Laser DGA in 2020. Our idea was to design the most accurate and robust instrument on the market. We developed, tested and redesigned many prototypes of the vacuum extractor, laser electronics and optical system in our laboratory until we presented Laser DGA."
          }
        </p>
        <p>
          {
            "Our R&D team has deep expertise in optics design, electronics design and applied laser spectroscopy. Members were separately involved in remote sensing of greenhouse gases, TDLAS for the European ExoMars mission, satellite-to-ground quantum communication and other projects. We joined our efforts as a team to develop Laser DGA in 2020."
          }
        </p>
        <Figure
          ru={ru}
          name="about-1"
          caption={"Laser optics — original website illustration"}
        />
      </Section>
      <Section title={"Pilot projects and testing"}>
        <p>
          {
            "The first pilot project operates on a transformer at a 500 kV substation. The original website also describes the first small batch being produced and sent to certification laboratories and pilot projects for testing."
          }
        </p>
        <Figure
          ru={ru}
          name="about-2"
          caption={"Laser DGA instrument and pilot project materials"}
        />
      </Section>
      <Section title={"Comparison of results"} id="results">
        <Figure
          ru={ru}
          name="about-3"
          caption={"Measurement results comparison from the original website"}
        />
        <MeasurementSummary ru={ru} />
        <p>
          {
            "The company’s stable development is supported by participation in international projects and exhibitions. Investment in research and development enables high-tech products, including online transformer condition monitoring systems and other hardware and software systems."
          }
        </p>
        <Figure
          ru={ru}
          name="about-4"
          caption={"Laser DGA for TNB — original website materials"}
        />
      </Section>
      <Section title={"Vision"}>
        <p>
          {
            "The transformer fleet is getting old. Transformer faults are critical for consumers and utilities because of their costs and the abnormal and emergency conditions that create instability in the power system."
          }
        </p>
      </Section>
      <Section title={"Idea"}>
        <p>
          {
            "Dissolved gas analysis (DGA) and measurement of moisture in transformer oil are key methods for assessing a power transformer’s condition. The idea is to apply new laser technology to DGA equipment."
          }
        </p>
      </Section>
      <Section title={"Modern solution"}>
        <p>
          {
            "An innovative laser-based online dissolved gas analyzer provides highly accurate, cost-effective data for diagnostics. High measurement accuracy is achieved through a combination of diode-laser absorption spectroscopy and vacuum extraction of gases from oil."
          }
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
  const preview = React.useRef<HTMLElement>(null);
  const previewHeading = React.useRef<HTMLHeadingElement>(null);
  React.useEffect(() => {
    const element = preview.current;
    if (!draft || !element) return;
    previewHeading.current?.focus({ preventScroll: true });
    approvedEnter(element, { distance: 4, duration: 0.18 });
    return () => stopApprovedMotion(element);
  }, [draft]);
  const text = draft
    ? `Name: ${draft.name}\nEmail: ${draft.email}\n\n${draft.message}`
    : "";
  const download = () => {
    const url = URL.createObjectURL(
      new Blob([text], {
        type: "text/plain;charset=utf-8",
      }),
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
        <Section title={"Send a message"}>
          <p>{"Please complete the fields below for more information."}</p>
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
              {"Name"}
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
              {"Message"}
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                maxLength={5000}
                required
              />
            </label>
            <p className="contact-page-note">
              {
                "This demo prepares a message for your email application. Your details are not stored or submitted to the website’s server."
              }
            </p>
            <button className="information-button" type="submit">
              {"Prepare message"}
            </button>
            {draft && (
              <section
                ref={preview}
                className="contact-draft"
                aria-label={"Message preview"}
              >
                <h3 ref={previewHeading} tabIndex={-1}>{"Review your message"}</h3>
                <pre>{text}</pre>
                <a
                  className="information-button"
                  href={`mailto:market@laser-dga.com?subject=${encodeURIComponent("Laser DGA enquiry")}&body=${encodeURIComponent(text)}`}
                >
                  {"Open email application"}
                </a>
                <button
                  type="button"
                  className="information-text-button"
                  onClick={download}
                >
                  {"Download message text"}
                </button>
                <button
                  type="button"
                  className="information-text-button"
                  onClick={() => {
                    form.current?.reset();
                    setDraft(null);
                    (form.current?.elements.namedItem("name") as HTMLInputElement | null)?.focus();
                  }}
                >
                  {"Clear"}
                </button>
              </section>
            )}
          </form>
        </Section>
        <aside className="contact-page-details" aria-label={"Contact details"}>
          <a href="mailto:market@laser-dga.com">market@laser-dga.com</a>
          <p>{"Finland, Helsinki"}</p>
          <a href="tel:+358415820416">+358 (41) 582 0416</a>
        </aside>
      </div>
      <Section title={"Dealers worldwide"}>
        <p>
          {
            "For a quotation please contact our offices in your region or contact us."
          }
        </p>
        <Figure
          ru={ru}
          name="contact-1"
          caption={
            "Dealer map from the original Contacts page. Open the image to view it at full size."
          }
        />
      </Section>
    </>
  );
}
function App() {
  const locale: Locale = "en";
  const ru = false;
  React.useEffect(() => {
    document.documentElement.lang = locale;
    document.title = `${titles[locale][page]} — Laser DGA`;
    const url = new URL(location.href);
    url.searchParams.delete("lang");
    history.replaceState(null, "", url);
  }, [locale, ru]);
  return (
    <>
      <a className="react-skip" href="#content">
        {"Skip to content"}
      </a>
      <Navigation
        config={{
          brand: true,
          locale,
          links: siteLinks(locale, page),
          secondaryAction: {
            label: "Let’s talk",
            href:
              page === "contacts" ? "#content" : pageHref("contacts", locale),
          },
        }}
      />
      <main className="information-page" id="content" tabIndex={-1}>
        <header className="information-intro">
          <a href={pageHref("index", locale)}>{"Home"}</a>
          <h1>{titles[locale][page]}</h1>
          <p>
            {page === "technology"
              ? "The science behind Laser DGA precision."
              : page === "about"
                ? "Laser expertise. Solutions for the energy sector."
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
      <FooterSection />
    </>
  );
}
createRoot(document.getElementById("information-app")!).render(<App />);
