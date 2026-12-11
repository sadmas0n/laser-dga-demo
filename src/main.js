import { approvedEnter, approvedValue } from "./approved-motion.js";
import {
  enter,
  closeDialog,
  showMenu,
  hideMenu,
  transitionChart,
  timing,
} from "./motion.js";
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const language = "en";
let enquiry = "";
const contactDialog = $("#contact-dialog");
const informationDialog = $("#information-dialog");
function closeMenu() {
  window.dispatchEvent(new Event("site-menu-close"));
}
function openDialog(dialog) {
  dialog.classList.remove("is-closing");
  dialog.getAnimations().forEach((animation) => animation.cancel());
  dialog.showModal();
  enter(dialog, {
    distance: 14,
    scale: 0.985,
  });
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
$$("#contact-dialog, #information-dialog").forEach((dialog) => {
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
      field.setCustomValidity("Please fill out this field.");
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
  approvedEnter($("#success-view"));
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
    new Blob([enquiry], {
      type: "text/plain;charset=utf-8",
    }),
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
      if (active) approvedEnter(step.querySelector("p"));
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
  const measurement = document.getElementById("workflow-measurement");
  const windowLabel = document.getElementById("workflow-period");
  if (measurement) measurement.textContent = `${gas} · ${gasValues[gas].toFixed(1)} ppm`;
  if (windowLabel) windowLabel.textContent = `${period === "24" ? "24 hours" : period + " days"} of illustrative readings`;
  $(".dashboard").dataset.gas = gas;
  const value = gasValues[gas];
  const announcement = document.getElementById("gas-announcement");
  if (announcement) announcement.textContent = `Illustrative trend: ${gas}, ${value.toFixed(1)} ppm, ${period === "24" ? "24 hours" : period + " days"}.`;
  $("#gas-value").textContent = value.toFixed(1);
  approvedValue($("#gas-value"));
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
    `${"Illustrative trend"} ${gas}, ${period === "24" ? "24 hours" : period + " days"}, ${value.toFixed(1)} ppm`,
  );
  const labels =
    period === "24"
      ? ["00:00", "12:00", "23:59"]
      : period === "7"
        ? ["Day 1", "Day 4", "Day 7"]
        : ["Day 1", "Day 15", "Day 30"];
  ["#axis-start", "#axis-mid", "#axis-end"].forEach((id, index) => {
    $(id).textContent = labels[index].replace("Day", "Day");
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
  const ru = false;
  information(
    "Laser DGA technical overview",
    [
      "Overview based on laser-dga.com. Confirm configurations, measurement ranges and detection limits with the manufacturer.",
    ],
    [
      ["Target gases", "CO, CO₂, CH₄, C₂H₂, C₂H₄, C₂H₆"],
      ["Moisture", "H₂O"],
      ["Measurement", "TDLAS"],
      ["Extraction", "Vacuum extraction, independent of oil type"],
      ["Calibration", "Built-in reference channel"],
      ["Consumable gases", "No carrier or calibration gas required"],
      ["Transformer coverage", "Up to three transformers per analyzer"],
      ["Diagnostics", "TCIM MAYAK"],
    ],
  );
});
const showPrivacy = () =>
  information("Demo privacy", [
    "This demo uses no analytics, advertising trackers, cookies or local storage. Images and fonts are served from the same origin.",
    "Form fields are processed in browser memory only and cleared when the dialog closes. “Open email app” passes the prepared text to your email application. You review and send the email yourself. If no email app opens, download the text and email market@laser-dga.com.",
    "When hosted on GitHub Pages, the hosting provider may retain technical logs, including IP addresses, under GitHub’s privacy policy. This describes the demo’s behavior and is not an approved company privacy policy.",
  ]);
window.addEventListener("hashchange", () => {
  if (location.hash === "#privacy") showPrivacy();
});
if (location.hash === "#privacy") showPrivacy();
