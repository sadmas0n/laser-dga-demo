export const motionTokens = {
  duration: {
    instant: 0.1,
    fast: 0.22,
    normal: 0.45,
    slow: 0.8,
    crawl: 1.15,
    fallback: 0.12,
  },
  easing: { smooth: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  distance: { xs: 3, sm: 8, md: 16, lg: 24 },
  scale: { rest: 1, enter: 0.985, hover: 1.015, press: 0.985, detail: 1.6 },
  stagger: 0.075,
};
export const springs = {
  snappy: { type: "spring" as const, stiffness: 360, damping: 34 },
  gentle: { type: "spring" as const, stiffness: 150, damping: 26 },
};
