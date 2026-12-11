import HomeSourceContent from "@/components/ui/home-source-content";
import { createPortal } from "react-dom";
import { createRoot } from "react-dom/client";
import FooterSection from "@/components/ui/footer";
import { Navigation } from "@/components/ui/saa-s-template";
import { siteLinks } from "./site-navigation";
import "./main.js";
function HomeHero() {
  return (
    <>
      <Navigation config={{ locale: "en", links: siteLinks("en", "index") }} />
      <section className="engineered-hero container" aria-labelledby="product-heading">
        <div className="engineered-hero-copy">
          <p className="section-label">Laser DGA / Online gas analyzer</p>
          <h1 id="product-heading">Online dissolved gas analysis for power transformers.</h1>
          <p className="hero-purpose">Laser-based gas measurement and MAYAK condition diagnostics.</p>
          <p className="hero-description">Laser-based gas analysis. Intelligent diagnostics. Know your transformer's condition. Stay ahead of failure.</p>
          <div className="engineering-actions">
            <a className="button" href="./contacts.html">Discuss your installation</a>
            <a className="engineering-secondary" href="#source-specifications">View measurement specifications</a>
          </div>
          <p className="hero-index">Measurement hardware <span>01 / LASER DGA</span></p>
        </div>
        <figure className="engineering-instrument">
          <div className="instrument-label"><span>LASER DGA</span><span>Online gas analyzer</span></div>
          <img src="./assets/device.webp" alt="Laser DGA online dissolved gas analyzer" width="447" height="1026" fetchPriority="high" />
          <dl className="instrument-notes">
            <div><dt>01 / Extraction</dt><dd>Vacuum gas extraction</dd></div>
            <div><dt>02 / Measurement</dt><dd>TDLAS spectroscopy</dd></div>
            <div><dt>03 / Reference</dt><dd>Self-calibrating channel</dd></div>
          </dl>
          <figcaption>Precision, engineered.</figcaption>
        </figure>
      </section>
      <HomeSourceContent />
      {createPortal(<FooterSection />, document.getElementById("site-footer")!)}
    </>
  );
}
createRoot(document.getElementById("home-hero")!).render(<HomeHero />);
