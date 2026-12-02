export function MeasurementSummary({
  ru
}: {
  ru: boolean;
}) {
  const rows = [["CO", "349.9", "11.8", "3.36%", "340"], ["CO₂", "875.3", "29.0", "3.32%", "1100"], ["CH₄", "37.9", "1.2", "3.04%", "36"], ["C₂H₆", "10.9", "0.9", "8.3%", "8.3"], ["C₂H₄", "2.0", "0.29", "14.5%", "0"], ["C₂H₂", "0.53", "0.04", "7.3%", "0"]];
  return <>
      <div className="data-measurement-mobile">
        <h3>{"Laser DGA results"}</h3>
        {rows.map((row, rowIndex) => <section className="data-mini-card" data-gas={["CO", "CO2", "CH4", "C2H6", "C2H4", "C2H2"][rowIndex]} key={row[0]} aria-label={row[0]}>
            <h4>{row[0]}</h4>
            <dl>
              {["Laser DGA, ppm", "Repeatability, ppm", "Repeatability, %", "Laboratory DGA, ppm"].map((label, index) => <div key={label}>
                  <dt>{label}</dt>
                  <dd>{row[index + 1]}</dd>
                </div>)}
            </dl>
          </section>)}
      </div>
      <div className="data-table-wrap" tabIndex={0} role="region" aria-label={"Comparison results, horizontally scrollable table"}>
        <table className="data-table">
          <caption>
            {"Laser DGA results — values from the original summary"}
          </caption>
          <thead>
            <tr>
              <th scope="col">{"Gas"}</th>
              <th scope="col">Laser DGA, ppm</th>
              <th scope="col">
                {"Repeatability, ppm"}
              </th>
              <th scope="col">
                {"Repeatability, %"}
              </th>
              <th scope="col">
                {"Laboratory DGA, ppm"}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => <tr key={row[0]} data-gas={["CO", "CO2", "CH4", "C2H6", "C2H4", "C2H2"][rowIndex]}>
                {row.map((cell, index) => index === 0 ? <th key={index} scope="row">
                      {cell}
                    </th> : <td key={index}>{cell}</td>)}
              </tr>)}
          </tbody>
        </table>
      </div>
      <p>
        {"The original summary defines repeatability as twice the standard deviation of 10 measurements. The laboratory reference is dated 13 November. Values and percentages are reproduced without recalculation; this is a published example, not current measurements."}
      </p>
    </>;
}
export function RecommendationSummary({
  ru
}: {
  ru: boolean;
}) {
  return <section className="data-summary" aria-label={"Recommendation text from the original interface"}>
      <p className="data-meta">
        {"Example from the original interface"}{" "}
        · T1 · <time dateTime="2024-06-03T11:00:00">2024-06-03 11:00:00</time>
      </p>
      <h3>
        {"High temperature defect per Duval triangle and pentagon"}
      </h3>
      <ul>
        {["Initiate lab sampling for confirmation.", "Check online DGA monitor for malfunctions.", "Consider shutting down the transformer for investigation."].map(item => <li key={item}>{item}</li>)}
      </ul>
    </section>;
}
