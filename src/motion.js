// Native browser motion: no animation framework or continuous animation loop.
const preference = matchMedia("(prefers-reduced-motion: reduce)");
const styles = getComputedStyle(document.documentElement);
export const timing = Object.freeze({
  fast: parseFloat(styles.getPropertyValue("--motion-fast")) || 180,
  normal: parseFloat(styles.getPropertyValue("--motion-normal")) || 320,
  slow: parseFloat(styles.getPropertyValue("--motion-slow")) || 620,
  stagger: 70,
  ease: "cubic-bezier(0.22, 1, 0.36, 1)",
});
const active = new Set();
const closingDialogs = new WeakSet();
const charts = new WeakMap();
export const canAnimate = () =>
  !preference.matches && typeof Element.prototype.animate === "function";

function play(element, frames, options = {}) {
  if (!canAnimate()) return null;
  const animation = element.animate(frames, {
    duration: timing.normal,
    easing: timing.ease,
    ...options,
  });
  active.add(animation);
  animation.finished.catch(() => {}).finally(() => active.delete(animation));
  return animation;
}

export function enter(
  element,
  { delay = 0, duration = timing.normal, distance = 12, scale = 1 } = {},
) {
  element.classList.remove("motion-pending");
  if (!canAnimate()) return null;
  const base = getComputedStyle(element).transform;
  const transform = base === "none" ? "" : base;
  return play(
    element,
    [
      {
        opacity: 0,
        transform:
          `translateY(${distance}px) scale(${scale}) ${transform}`.trim(),
      },
      { opacity: 1, transform: `translateY(0) scale(1) ${transform}`.trim() },
    ],
    { delay, duration, fill: "backwards" },
  );
}

export function exit(element, { distance = -6 } = {}) {
  if (!canAnimate()) return null;
  // Cancel an interrupted entrance before measuring the normal CSS state.
  element.getAnimations().forEach((animation) => animation.cancel());
  return play(
    element,
    [
      { opacity: 1, transform: "translateY(0) scale(1)" },
      { opacity: 0, transform: `translateY(${distance}px) scale(.99)` },
    ],
    { duration: timing.fast, fill: "forwards" },
  );
}

export function showMenu(menu) {
  menu.getAnimations().forEach((animation) => animation.cancel());
  menu.hidden = false;
  enter(menu, { distance: -8, duration: timing.fast });
  [...menu.children].forEach((item, index) =>
    enter(item, {
      delay: (index * timing.stagger) / 2,
      distance: -5,
      duration: timing.fast,
    }),
  );
}

export function hideMenu(menu, shouldHide) {
  const animation = exit(menu);
  if (!animation) {
    menu.hidden = true;
    return;
  }
  animation.finished
    .catch(() => {})
    .finally(() => {
      if (shouldHide()) menu.hidden = true;
      animation.cancel();
    });
}

export function closeDialog(dialog) {
  if (!dialog.open || closingDialogs.has(dialog)) return;
  const animation = exit(dialog, { distance: 8 });
  if (!animation) {
    dialog.close();
    return;
  }
  dialog.classList.add("is-closing");
  closingDialogs.add(dialog);
  animation.finished
    .catch(() => {})
    .finally(() => {
      closingDialogs.delete(dialog);
      if (dialog.open) dialog.close();
      dialog.classList.remove("is-closing");
      animation.cancel();
    });
}

function draw(points, line, area) {
  const path = `M${points.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" L")}`;
  line.setAttribute("d", path);
  area.setAttribute("d", `${path} L420,145 L0,145 Z`);
}

export function transitionChart(line, area, points) {
  const previous = charts.get(line);
  if (previous?.frame) cancelAnimationFrame(previous.frame);
  const state = { points, frame: 0 };
  charts.set(line, state);
  if (
    !previous ||
    !canAnimate() ||
    points.every((point, index) => point[1] === previous.points[index][1])
  ) {
    draw(points, line, area);
    return;
  }
  const from = previous.points;
  const start = performance.now();
  const frame = (now) => {
    const progress = Math.min(
      1,
      Math.max(0.002, (now - start) / timing.normal),
    );
    const eased = 1 - (1 - progress) ** 3;
    state.points = points.map(([x, y], index) => [
      x,
      from[index][1] + (y - from[index][1]) * eased,
    ]);
    draw(state.points, line, area);
    if (progress < 1 && canAnimate())
      state.frame = requestAnimationFrame(frame);
    else {
      state.points = points;
      state.frame = 0;
      draw(points, line, area);
    }
  };
  frame(start);
}

function traceSpectrum(element) {
  const path = element.querySelector(".spectrum-line");
  if (!path || !canAnimate()) return;
  const length = path.getTotalLength();
  play(
    path,
    [
      { strokeDasharray: `${length} ${length}`, strokeDashoffset: `${length}` },
      { strokeDasharray: `${length} ${length}`, strokeDashoffset: "0" },
    ],
    { duration: timing.slow * 1.5 },
  );
}

export function initializeMotion() {
  if (!canAnimate()) return;
  const hero = document.querySelectorAll(".hero-copy > *");
  hero.forEach((element, index) =>
    enter(element, {
      delay: index * timing.stagger,
      duration: timing.slow,
      distance: 18,
    }),
  );
  const legacyVisual = document.querySelector(".hero-visual");
  if (legacyVisual)
    enter(legacyVisual, {
      delay: timing.stagger * 2,
      duration: timing.slow,
      distance: 16,
    });

  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        enter(entry.target, { duration: timing.slow, distance: 18 });
        if (entry.target.matches(".spectrum")) traceSpectrum(entry.target);
      }
    },
    { threshold: 0.1, rootMargin: "0px 0px -28px 0px" },
  );

  document
    .querySelectorAll(
      ".numbers > div,.section-heading,.device-stage,.product-information,.gas-strip,.spectrum,.tech-steps,.mayak-copy,.dashboard,.about-photo,.about-copy,.contact-section",
    )
    .forEach((element) => {
      // Hide only below-the-fold content after the observer is available.
      if (element.getBoundingClientRect().top > innerHeight)
        element.classList.add("motion-pending");
      observer.observe(element);
    });
  preference.addEventListener("change", () => {
    if (!preference.matches) return;
    observer.disconnect();
    active.forEach((animation) => animation.cancel());
    document
      .querySelectorAll(".motion-pending")
      .forEach((element) => element.classList.remove("motion-pending"));
  });
}
