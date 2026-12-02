// Shared, same-origin image inspection. No canvas redrawing or data alteration.
const dialog = document.createElement("dialog");
dialog.className = "data-viewer";
dialog.setAttribute("aria-labelledby", "data-viewer-title");
const toolbar = document.createElement("div");
toolbar.className = "data-viewer-toolbar";
const title = document.createElement("h2");
title.id = "data-viewer-title";
const controls = document.createElement("div");
controls.className = "data-viewer-controls";
const viewport = document.createElement("div");
viewport.className = "data-viewer-viewport";
viewport.tabIndex = 0;
const canvas = document.createElement("div");
canvas.className = "data-viewer-canvas";
viewport.append(canvas);
const note = document.createElement("p");
note.className = "data-viewer-note";
toolbar.append(title, controls);
dialog.append(toolbar, viewport, note);
document.body.append(dialog);
let opener = null,
  image = null,
  scale = 1,
  fitWidth = 0;
const ru = () => document.documentElement.lang === "ru";
const button = (key) => {
  const b = document.createElement("button");
  b.type = "button";
  b.dataset.viewerAction = key;
  controls.append(b);
  return b;
};
const minus = button("out"),
  plus = button("in"),
  fit = button("fit"),
  actual = button("actual"),
  close = button("close");
const steps = [1, 1.5, 2, 3, 4];
const level = document.createElement("output");
level.className = "data-viewer-level";
level.setAttribute("aria-live", "polite");
controls.insertBefore(level, fit);
function labels() {
  minus.textContent = "−";
  minus.setAttribute("aria-label", ru() ? "Уменьшить" : "Zoom out");
  plus.textContent = "+";
  plus.setAttribute("aria-label", ru() ? "Увеличить" : "Zoom in");
  fit.textContent = ru() ? "Вписать" : "Fit";
  actual.textContent = "1:1";
  actual.setAttribute("aria-label", ru() ? "Исходный размер" : "Original size");
  close.textContent = ru() ? "Закрыть" : "Close";
  note.textContent = ru()
    ? "Масштаб: кнопки + и −. Прокрутка — для перемещения. Esc — закрыть. Увеличение не добавляет деталей, отсутствующих в исходнике."
    : "Use + and − to zoom, scroll to move, and Esc to close. Zoom cannot add detail missing from the original.";
  viewport.setAttribute(
    "aria-label",
    ru() ? "Область изображения с прокруткой" : "Scrollable image area",
  );
}
function zoom(next) {
  if (!image || !fitWidth) return;
  scale = next;
  dialog.dataset.mode = "zoom";
  image.width = Math.round(fitWidth * scale);
  image.removeAttribute("height");
  minus.disabled = scale <= 1;
  plus.disabled = scale >= 4;
  level.textContent = `${Math.round(scale * 100)}%`;
}
function reset() {
  if (!image) return;
  scale = 1;
  dialog.dataset.mode = "fit";
  image.removeAttribute("width");
  image.removeAttribute("height");
  viewport.scrollTo(0, 0);
  requestAnimationFrame(() => {
    if (image) fitWidth = image.getBoundingClientRect().width;
  });
  minus.disabled = true;
  plus.disabled = false;
  level.textContent = "100%";
}
minus.onclick = () => zoom([...steps].reverse().find((s) => s < scale) ?? 1);
plus.onclick = () => zoom(steps.find((s) => s > scale) ?? 4);
fit.onclick = reset;
actual.onclick = () => {
  if (image && fitWidth) zoom(image.naturalWidth / fitWidth);
};
close.onclick = () => dialog.close();
dialog.addEventListener("close", () => {
  document.body.classList.remove("data-viewer-open");
  canvas.replaceChildren();
  image = null;
  opener?.focus({ preventScroll: true });
});
window.addEventListener("resize", () => {
  if (dialog.open && dialog.dataset.mode === "fit") reset();
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("keydown", (event) => {
  if (event.key === "Tab") {
    const items = [
      ...dialog.querySelectorAll('button:not([disabled]), [tabindex="0"]'),
    ];
    const first = items[0],
      last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
    return;
  }
  if (
    event.target instanceof HTMLButtonElement &&
    [" ", "Enter"].includes(event.key)
  )
    return;
  if (["+", "="].includes(event.key)) {
    event.preventDefault();
    plus.click();
  } else if (event.key === "-") {
    event.preventDefault();
    minus.click();
  } else if (event.key === "0") {
    event.preventDefault();
    reset();
  }
});
document.addEventListener("click", (event) => {
  const trigger = event.target.closest?.("[data-figure-src]");
  if (!trigger) return;
  const source = new URL(trigger.dataset.figureSrc, location.href);
  if (source.origin !== location.origin) return;
  event.preventDefault();
  opener = trigger;
  labels();
  title.textContent =
    trigger.dataset.figureCaption ?? (ru() ? "Изображение" : "Image");
  image = document.createElement("img");
  image.alt = title.textContent;
  image.onload = reset;
  image.src = trigger.dataset.figureSrc;
  canvas.replaceChildren(image);
  dialog.dataset.mode = "fit";
  dialog.showModal();
  document.body.classList.add("data-viewer-open");
  close.focus();
});
