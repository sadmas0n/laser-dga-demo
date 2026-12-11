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
  // Only transient feedback and data changes animate. Reading content stays visible.
  const changes = new MutationObserver(records => {
    for (const record of records) for (const node of record.addedNodes) if (node instanceof HTMLElement) {
      const draft = node.matches(".contact-draft") ? node : node.querySelector(".contact-draft");
      if (draft) approvedEnter(draft, { distance: 4, duration: 0.18 });
    }
  });
  changes.observe(document.body, { childList: true, subtree: true });
  const settle = () => { running.forEach(c => { c.complete?.(); c.stop(); }); running.clear(); chartTargets.forEach((value, element) => element.setAttribute("d", value)); };
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const preference = () => { if (media.matches) settle(); };
  media.addEventListener("change", preference);
  return () => { changes.disconnect(); media.removeEventListener("change", preference); settle(); chartTargets.clear(); };
}
