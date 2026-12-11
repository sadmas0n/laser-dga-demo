import HeroDemo from "@/components/ui/responsive-hero-demo";
import HomeSourceContent from "@/components/ui/home-source-content";
import { createPortal } from "react-dom";
import { createRoot } from "react-dom/client";
import FooterSection from "@/components/ui/footer";
import { Navigation } from "@/components/ui/site-navigation";
import { siteLinks } from "./site-navigation";
import "./main.js";
function InstrumentOverview() {
  return (
    <div>
      <figure className="engineering-instrument">
        <div className="instrument-label">
          <span>LASER DGA</span>
          <span>Online gas analyzer</span>
        </div>
        <img
          src="./assets/device.webp"
          alt="Laser DGA online dissolved gas analyzer"
          width="447"
          height="1026"
          loading="lazy"
        decoding="async"
        />
        <dl className="instrument-notes">
          <div>
            <dt>01 / Extraction</dt>
            <dd>Vacuum gas extraction</dd>
          </div>
          <div>
            <dt>02 / Measurement</dt>
            <dd>TDLAS spectroscopy</dd>
          </div>
          <div>
            <dt>03 / Reference</dt>
            <dd>Self-calibrating channel</dd>
          </div>
        </dl>
        <figcaption>Precision, engineered.</figcaption>
      </figure>
      <p className="hero-index">
        Measurement hardware <span>01 / LASER DGA</span>
      </p>
    </div>
  );
}
function HomeHero() {
  return (
    <>
      <Navigation config={{ locale: "en", links: siteLinks("en", "index") }} />
      <HeroDemo />
      <HomeSourceContent />
      {createPortal(
        <InstrumentOverview />,
        document.getElementById("product-instrument")!,
      )}
      {createPortal(<FooterSection />, document.getElementById("site-footer")!)}
    </>
  );
}
document.getElementById("product-instrument")!.replaceChildren();
createRoot(document.getElementById("home-hero")!).render(<HomeHero />);
