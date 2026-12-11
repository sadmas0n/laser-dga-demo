import { createPortal } from "react-dom";
import { DataFigure } from "@/components/ui/data-figure";
import specifications from "@/src/data/specifications.json";
const figure = (name: string, caption: string, animated = false) => (
  <DataFigure
    src={name.startsWith("specification-") ? `./assets/redrawn/${name}.svg` : `./assets/source/${name}-preview.webp`}
    caption={caption}
    motionSrc={animated ? `./assets/source/${name}-animated.webp` : undefined}
  />
);
export default function HomeSourceContent() {
  return (
    <>
      {createPortal(
        <div className="source-specifications">
          <div className="section-heading">
            <div>
              <p className="section-label">Product documentation</p>
              <h2>Specifications & certification.</h2>
            </div>
            <p>
              Manufacturer tables cover measurement ranges, accuracy,
              interfaces, operating conditions and installation requirements.
            </p>
          </div>
          <p className="source-lead">
            Laser DGA combines vacuum gas extraction with tunable diode laser
            absorption spectroscopy for maintenance-free, drift-free operation
            without cross-sensitivity to VOCs. A single-mode, narrow-linewidth
            laser provides selective gas measurement; a multipass optical system
            provides a low detection limit. The reference channel
            self-calibrates measurements, and vacuum extraction is independent
            of oil type.
          </p>
          <div className="source-grid">
            {specifications.map((spec, index) => (
              <details className="specification-group" key={spec.id} open={index === 0}>
                <summary><span className="document-number">0{index + 1}</span><span>{spec.title}</span><span className="disclosure-sign" aria-hidden="true">+</span></summary>
                <div className="specification-body">
                  <div className="specification-scroll" role="region" aria-label={`${spec.title} table, scroll horizontally if needed`} tabIndex={0}>
                    <table className="specification-table">
                      <caption>{spec.title} — manufacturer specifications</caption>
                      <thead><tr>{spec.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead>
                      <tbody>{spec.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0 ? <th scope="row" key={j}>{cell}</th> : <td key={j}>{cell}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                  <p className="table-scroll-note">Measurement ranges, accuracy and technical values from the manufacturer specification. On small screens, swipe the table horizontally.</p>
                  <details className="original-document"><summary>Original specification graphic</summary>{figure(spec.original, ["Gas and moisture measurement ranges and accuracy", "Enclosure protection, operating environment, oil lines and service life", "Status indicators, digital interfaces, communication protocols and alarms", "Power supply, consumption, warm-up, dimensions and weight"][index])}</details>
                </div>
              </details>
            ))}
          </div>
          <div className="source-certificate" id="certification">
            <div>
              <h3>Certificate 25CETS014</h3>
              <p>
                Certificate for Laser DGA (Mayak Oy), as published by the
                manufacturer. Open the document to inspect the complete
                certificate.
              </p>
            </div>
            {figure(
              "certificate",
              "Certificate 25CETS014 — Laser DGA (Mayak Oy)",
            )}
          </div>
        </div>,
        document.getElementById("source-specifications")!,
      )}
      {createPortal(
        <>
          <div className="field-context">
            <figure><img src="./assets/substation-960.webp" alt="Power transformers at a high-voltage electrical substation" width="960" height="693" loading="lazy" /><figcaption>Built on laser expertise. Designed for energy.</figcaption></figure>
            <div><p className="section-label">Precision that protects.</p><h3>A clearer view.<br />A stronger grid.</h3><p>Online monitoring in the operating environment.</p></div>
          </div>
          <div className="section-heading">
            <div>
              <p className="section-label">Why it matters</p>
              <h2>
                Protect the heart
                <br />
                of the power grid.
              </h2>
            </div>
            <p>
              Power transformers are essential at every substation. Accurate
              online diagnostics supports reliable electricity supply.
            </p>
          </div>
          <div className="source-why">
            <div>
              <p>
                Power is an important part of everyday life. Grids distribute
                electrical power, and power transformers operate at the
                junctions of those grids: substations.
              </p>
              <p>
                Power transformers are a substation’s most expensive assets,
                representing 60% of the total investment according to the
                original website. The transformer fleet is ageing. Faults bring
                costs to consumers and utilities, while abnormal and emergency
                operating conditions create instability in the power system.
              </p>
              <p>
                Transformers require accurate and reliable online diagnostic
                tools to control their operation and maintain energy supply.
                Continuous monitoring of gases and moisture dissolved in oil
                provides data for monitoring and predicting the technical
                condition of oil-filled power equipment.
              </p>
            </div>
            <img
              src="./assets/source/power-grid.webp"
              alt="Power transmission infrastructure — original website illustration"
              loading="lazy"
              width="1800"
              height="1260"
            />
          </div>
          <div className="source-statistics">
            <div>
              <strong>70%</strong>
              <p>
                of the world’s transformers are 25 years or older; 60% of
                circuit breakers are over 30 years old.
              </p>
            </div>
            <div>
              <strong>5%</strong>
              <p>
                of operating transformers older than 25 years are equipped with
                dissolved gas monitoring systems.
              </p>
            </div>
            <div>
              <strong>19%</strong>
              <p>of users collect processing data in their system.</p>
            </div>
          </div>
          <p className="source-note">
            Figures reproduced from the original Laser DGA website.
          </p>
        </>,
        document.getElementById("source-why")!,
      )}
      {createPortal(
        <>
          <div className="section-heading">
            <div>
              <p className="section-label">Laser DGA & MAYAK</p>
              <h2>
                From measurement
                <br />
                to fleet intelligence.
              </h2>
            </div>
            <p>
              Hardware and software combine to turn dissolved gas measurements
              into automated diagnostics.
            </p>
          </div>
          <p className="source-lead">
            Dissolved gas analysis and measurement of moisture in transformer
            oil are key methods for assessing transformer condition. The
            manufacturer describes Laser DGA as a highly accurate,
            cost-effective online analyzer for CO, CO₂, CH₄, C₂H₂, C₂H₄ and
            C₂H₆. Measurement accuracy comes from combining diode-laser
            absorption spectroscopy with vacuum extraction of gases from oil.
          </p>
          <div className="source-grid">
            {figure(
              "gas-analysis",
              "Laser DGA gas analysis — original animated illustration",
              true,
            )}
            {figure(
              "monitoring",
              "Continuous transformer monitoring — original animated illustration",
              true,
            )}
          </div>
          <p className="source-lead">
            The high-level MAYAK automated monitoring system consists of
            software and a DGA monitoring device. It uses online monitoring
            results with greater reliability and automates diagnosis and
            interpretation, reducing the need for personnel to decode monitoring
            data.
          </p>
          <div className="source-grid">
            {figure(
              "software-interface",
              "Transformer and MAYAK diagnostic interface",
            )}
            {figure(
              "system-architecture",
              "MAYAK fleet monitoring and integrated diagnostics",
            )}
          </div>
          <ul className="source-benefits">
            <li>
              Use one gas analyzer for up to three transformers simultaneously.
            </li>
            <li>
              Reduce the cost of dissolved gas diagnostics and monitoring.
            </li>
            <li>
              Automate monitoring to obtain predictive dissolved gas
              concentrations in oil.
            </li>
            <li>Help prevent accidents and losses.</li>
          </ul>

          <p className="source-note">
            Space technologies for energy-sector needs: the original site
            references the ExoMars 2022 mission.
          </p>
        </>,
        document.getElementById("source-monitoring")!,
      )}
    </>
  );
}
