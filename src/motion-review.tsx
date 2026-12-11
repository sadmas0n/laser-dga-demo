import FooterSection from "@/components/ui/footer";
("use client");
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
import { Navigation } from "@/components/ui/site-navigation";
import { siteLinks } from "./site-navigation";

const proposals = [
  [
    "Hero entrance",
    "Home",
    "The heading, description and photograph appear in sequence with a 16 px offset.",
    "0.8 s",
  ],
  [
    "Section reveals",
    "All pages",
    "Sections appear once as they enter the viewport. Cards follow at 75 ms intervals.",
    "0.8 s",
  ],
  [
    "Buttons",
    "All pages",
    "A small lift on hover and a soft press response. Touch devices use the press response.",
    "Soft spring",
  ],
  [
    "Active navigation",
    "Shared navigation",
    "A red line smoothly marks the selected section.",
    "0.22 s",
  ],
  [
    "Mobile menu",
    "Phones and tablets",
    "The panel fades in and links appear in sequence. Repeated taps interrupt the transition.",
    "0.45 s",
  ],
  [
    "Metrics",
    "Home and summaries",
    "Values appear with their labels. Numbers remain stable instead of counting up from zero.",
    "0.8 s",
  ],
  [
    "Chart drawing",
    "Home",
    "The line draws once from left to right, followed by its marker. Measurement images remain static.",
    "1.15 s",
  ],
  [
    "Gas selection",
    "Interactive chart",
    "The curve and value transition to the selected demonstration series. Another click changes the target immediately.",
    "0.45 s",
  ],
  [
    "Expandable explanations",
    "Technology and help",
    "Text and icons transition without stretching letters or shifting adjacent content.",
    "0.22–0.45 s",
  ],
  [
    "Inline images",
    "Charts and photographs",
    "Images fit their sections directly, with no popup or zoom controls.",
    "0.45 s",
  ],
  [
    "Prepared enquiry",
    "Contacts",
    "A quiet confirmation that the draft is ready to review. The message has not been sent.",
    "0.45 s",
  ],
  [
    "Page transitions",
    "All pages",
    "The previous content fades out before the next content appears. Navigation proceeds immediately.",
    "0.22 + 0.45 s",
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
      <p> Laser DGA · precise measurements </p>
      <img src="./assets/substation-640.webp" alt="Substation" />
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
        aria-label="Demonstration curves, not measurements"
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
      <p className="sample-note"> Illustrative data </p>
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
  const [language, setLanguage] = React.useState(run % 2 === 1);
  const entry = { opacity: 0, y: s.distance };
  const rest = { opacity: 1, y: 0 };
  const leave = { opacity: 0, y: -s.distance };
  if (index === 0) return <HeroSample run={run} />;
  if (index === 1)
    return (
      <div className="sample-three">
        {["Measure", "Diagnose", "Decide"].map((text, i) => (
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
            <p> Revealed in the viewport </p>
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
          {open ? "Press received" : "Contact the team"}
        </motion.button>
        <p className="sample-note"> Hover or press </p>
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
        <p className="sample-note"> Select another section </p>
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
          ["6 + H₂O", "Gases and moisture"],
          ["3", "Transformer"],
          ["24/7", "Monitoring"],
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
          {" "}
          How does TDLAS work?{" "}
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
                {" "}
                The laser reads molecular absorption lines to determine the gas
                concentration.{" "}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  if (index === 9)
    return (
      <div className="sample-inline-image">
        <motion.img
          src="./assets/pages/about-3.webp"
          alt="Laser DGA results comparison"
          initial={run ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={s.transition("fast")}
        />
      </div>
    );
  if (index === 10)
    return (
      <div className="sample-center">
        <button className="sample-cta" onClick={() => setOpen(!open)}>
          {" "}
          Prepare draft{" "}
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
                <span> Draft ready for review </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  return (
    <div className="sample-language">
      <button onClick={() => setLanguage(!language)}>Change content</button>
      <AnimatePresence mode="wait">
        <motion.div
          key={String(language)}
          initial={{ opacity: 0, y: s.reduced ? 0 : m.distance.sm }}
          animate={rest}
          exit={{ opacity: 0, y: s.reduced ? 0 : -m.distance.sm }}
          transition={s.transition()}
        >
          <h3>{language ? "Transformer intelligence." : "A clearer view."}</h3>
          <p>
            {language
              ? "Continuous insight into transformer condition."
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
    Object.fromEntries(proposals.map((_, i) => [i, "approved"])),
  );
  const [visible, setVisible] = React.useState(true);
  React.useEffect(() => {
    document.documentElement.lang = "en";
    const update = () => setVisible(document.visibilityState !== "hidden");
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  const reduced = !!systemReduced || safe;
  const report = proposals
    .map(
      (p, i) =>
        `${String(i + 1).padStart(2, "0")}. ${p[0]} — ${decisions[i] ?? "not reviewed"}`,
    )
    .join("\n");
  const download = () => {
    const url = URL.createObjectURL(
      new Blob(["Laser DGA animations\n\n" + report], {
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
            locale: "en",
            links: siteLinks("en"),
            onLocaleChange: () => location.assign("./index.html"),
          }}
        />
        <main className="motion-review">
          <header className="motion-review-intro">
            <p className="review-eyebrow"> LASER DGA · MOTION REVIEW </p>
            <h1>
              {" "}
              Motion you can <br /> evaluate.{" "}
            </h1>
            <p>
              {" "}
              Twelve interaction examples. Use Replay to view each animation.
              The mobile menu is implemented and image viewing has been
              simplified.{" "}
            </p>
            <div className="review-settings">
              <label>
                {" "}
                Playback speed{" "}
                <select
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                >
                  <option value={1}> Normal </option>
                  <option value={0.5}> Slow · 0.5× </option>
                </select>
              </label>
              <label className="review-checkbox">
                <input
                  type="checkbox"
                  checked={safe}
                  onChange={(e) => setSafe(e.target.checked)}
                />{" "}
                Reduce motion{" "}
              </label>
            </div>
            {systemReduced && (
              <p className="review-reduced">
                {" "}
                Reduced motion is enabled in your system. Short fades replace
                movement.{" "}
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
                    <p> Preview paused </p>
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
                    {" "}
                    Replay <span className="sr-only"> example {i + 1}</span>
                  </button>
                  <button
                    aria-pressed={decisions[i] === "approved"}
                    onClick={() =>
                      setDecisions((d) => ({ ...d, [i]: "approved" }))
                    }
                  >
                    {" "}
                    Approved{" "}
                  </button>
                  <button
                    aria-pressed={decisions[i] === "needs changes"}
                    onClick={() =>
                      setDecisions((d) => ({ ...d, [i]: "needs changes" }))
                    }
                  >
                    {" "}
                    Needs changes{" "}
                  </button>
                </div>
              </article>
            ))}
          </div>
          <section
            className="review-summary"
            aria-labelledby="review-summary-title"
          >
            <h2 id="review-summary-title"> Your choices </h2>
            <p>
              {" "}
              Choices remain on this page until it is closed. Download the list
              to keep your decisions.{" "}
            </p>
            <p aria-live="polite">
              {" "}
              Reviewed: {Object.keys(decisions).length} of 12{" "}
            </p>
            <button className="review-replay" onClick={download}>
              {" "}
              Download decisions{" "}
            </button>
            <a href="./index.html"> Return to site </a>
          </section>
        </main>
        <FooterSection />
      </SettingsContext.Provider>
    </MotionConfig>
  );
}
createRoot(document.getElementById("motion-review-app")!).render(<App />);
