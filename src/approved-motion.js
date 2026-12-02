"use client";
import { animate } from "motion/react";
import { motionTokens as m, springs } from "../lib/motion-tokens";

const running = new Set();
const byTarget = new WeakMap();
const chartTargets = new Map();
const reduced = () =>
  typeof window === "undefined" ||
  matchMedia("(prefers-reduced-motion: reduce)").matches;
function track(control, element) {
  running.add(control);
  Promise.resolve(control)
    .then(() => running.delete(control))
    .catch(() => running.delete(control));
  if (element) byTarget.set(element, control);
  return control;
}
function stopPrevious(element) {
  const previous = byTarget.get(element);
  if (previous) {
    running.delete(previous);
    previous.stop();
  }
}
export function approvedEnter(
  element,
  { distance = m.distance.md, duration = m.duration.normal, delay = 0 } = {},
) {
  if (!element) return;
  stopPrevious(element);
  element.classList.remove("motion-pending");
  const safe = reduced();
  return track(
    animate(
      element,
      { opacity: [0, 1], y: [safe ? 0 : distance, 0] },
      {
        duration: safe ? m.duration.fallback : duration,
        ease: m.easing.smooth,
        delay: safe ? 0 : delay,
      },
    ),
    element,
  );
}
export function morphApprovedChart(line, area, points) {
  const path = `M${points.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" L")}`;
  const fill = `${path} L420,145 L0,145 Z`;
  let endpoint = line.parentElement.querySelector(".chart-endpoint");
  if (!endpoint) {
    endpoint = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    endpoint.classList.add("chart-endpoint");
    endpoint.setAttribute("r", "4");
    endpoint.setAttribute("aria-hidden", "true");
    line.parentElement.append(endpoint);
  }
  endpoint.setAttribute("cx", String(points[points.length - 1][0]));
  endpoint.setAttribute("cy", String(points[points.length - 1][1]));
  const seen = chartTargets.has(line);
  chartTargets.set(line, path);
  chartTargets.set(area, fill);
  for (const [element, target] of [
    [line, path],
    [area, fill],
  ]) {
    stopPrevious(element);
    if (!seen || reduced() || document.visibilityState === "hidden")
      element.setAttribute("d", target);
    else
      track(
        animate(
          element,
          { d: target },
          { duration: m.duration.normal, ease: m.easing.smooth },
        ),
        element,
      );
  }
  if (seen && !reduced()) {
    stopPrevious(endpoint);
    track(
      animate(
        endpoint,
        { opacity: [0, 1] },
        {
          duration: m.duration.fast,
          delay: m.duration.normal,
          ease: m.easing.smooth,
        },
      ),
      endpoint,
    );
  }
}
export const approvedValue = (element) =>
  approvedEnter(element, { distance: 0, duration: m.duration.fast });
export function installApprovedMotion() {
  if (document.getElementById("motion-review-app")) return () => {};
  const registered = new Set();
  const once = new Set();
  const touched = new Set();
  const selector =
    ".numbers>div,.section-heading,.device-stage,.product-information,.gas-strip,.spectrum,.tech-steps,.mayak-copy,.dashboard,.about-photo,.about-copy,.contact-section,.information-section,.information-intro,.mayak-article>section";
  const settle = () => {
    running.forEach((c) => {
      c.complete?.();
      c.stop();
    });
    running.clear();
    for (const element of registered) {
      element.classList.remove("motion-pending");
      element.style.opacity = "1";
      element.style.transform = "none";
    }
    for (const element of touched) element.style.transform = "none";
    chartTargets.forEach((value, element) => element.setAttribute("d", value));
  };
  const show = (element) => {
    if (once.has(element)) return;
    once.add(element);
    const metric = element.parentElement?.classList.contains("numbers");
    const index = metric
      ? [...element.parentElement.children].indexOf(element)
      : 0;
    approvedEnter(element, {
      duration: element.classList.contains("information-intro")
        ? m.duration.normal
        : m.duration.slow,
      delay: index * m.stagger,
    });
    if (!reduced())
      for (const path of element.querySelectorAll(".spectrum-line,#chart-line"))
        track(
          animate(
            path,
            { pathLength: [0, 1] },
            { duration: m.duration.crawl, ease: m.easing.smooth },
          ),
        );
    if (!reduced())
      for (const marker of element.querySelectorAll(
        ".spectrum-point,.chart-endpoint",
      ))
        track(
          animate(
            marker,
            { opacity: [0, 1] },
            {
              duration: m.duration.fast,
              delay: m.duration.crawl,
              ease: m.easing.smooth,
            },
          ),
          marker,
        );
  };
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
          show(entry.target);
        }
    },
    { threshold: 0.1, rootMargin: "0px 0px -24px 0px" },
  );
  const register = () => {
    for (const element of document.querySelectorAll(selector)) {
      if (registered.has(element)) continue;
      registered.add(element);
      if (reduced()) {
        once.add(element);
        continue;
      }
      if (element.getBoundingClientRect().top > innerHeight)
        element.classList.add("motion-pending");
      observer.observe(element);
    }
  };
  register();
  const changes = new MutationObserver((records) => {
    register();
    for (const record of records)
      for (const node of record.addedNodes)
        if (node instanceof HTMLElement) {
          const draft = node.matches(".contact-draft")
            ? node
            : node.querySelector(".contact-draft");
          if (draft) approvedEnter(draft, { distance: m.distance.sm });
        }
  });
  changes.observe(document.body, { childList: true, subtree: true });
  const languages = new MutationObserver(() => {
    for (const element of document.querySelectorAll(
      ".information-intro,.information-content,.mayak-article,.numbers,.product-information,.mayak-copy,.about-copy",
    )) {
      const box = element.getBoundingClientRect();
      if (box.bottom > 80 && box.top < innerHeight)
        approvedEnter(element, { distance: m.distance.xs });
    }
  });
  languages.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });
  const buttonSelector =
    ".button,.information-button,.template-hero>a,.chart-periods button,.gas-tabs button,[data-site-navigation]>nav>div:last-child>a";
  const target = (event) => event.target.closest?.(buttonSelector);
  const move = (element, pose) => {
    if (!element || reduced()) return;
    touched.add(element);
    stopPrevious(element);
    track(animate(element, pose, springs.snappy), element);
  };
  const over = (event) => {
    const el = target(event);
    if (
      el &&
      event.pointerType !== "touch" &&
      !el.contains(event.relatedTarget)
    )
      move(el, { y: -m.distance.xs, scale: m.scale.hover });
  };
  const out = (event) => {
    const el = target(event);
    if (el && !el.contains(event.relatedTarget)) move(el, { y: 0, scale: 1 });
  };
  const down = (event) => move(target(event), { y: 0, scale: m.scale.press });
  const up = (event) => move(target(event), { y: 0, scale: 1 });
  document.addEventListener("pointerover", over);
  document.addEventListener("pointerout", out);
  document.addEventListener("pointerdown", down);
  document.addEventListener("pointerup", up);
  document.addEventListener("pointercancel", up);
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const preference = () => {
    if (media.matches) settle();
  };
  media.addEventListener("change", preference);
  const visibility = () => {
    if (document.visibilityState === "hidden") settle();
  };
  document.addEventListener("visibilitychange", visibility);
  return () => {
    observer.disconnect();
    changes.disconnect();
    languages.disconnect();
    media.removeEventListener("change", preference);
    document.removeEventListener("visibilitychange", visibility);
    document.removeEventListener("pointerover", over);
    document.removeEventListener("pointerout", out);
    document.removeEventListener("pointerdown", down);
    document.removeEventListener("pointerup", up);
    document.removeEventListener("pointercancel", up);
    settle();
    chartTargets.clear();
  };
}
