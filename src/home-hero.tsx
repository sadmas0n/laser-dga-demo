import React from "react";
import { createRoot } from "react-dom/client";
import { Hero, Navigation } from "@/components/ui/saa-s-template";
import { siteLinks } from "./site-navigation";
import "./main.js";
function HomeHero() {
  const [ru, setRu] = React.useState(document.documentElement.lang === "ru");
  React.useEffect(() => {
    const change = () => setRu(document.documentElement.lang === "ru");
    window.addEventListener("site-locale", change);
    return () => window.removeEventListener("site-locale", change);
  }, []);
  return (
    <>
      <Navigation
        config={{
          locale: ru ? "ru" : "en",
          links: siteLinks(ru ? "ru" : "en", "index"),
          onLocaleChange: () =>
            window.dispatchEvent(new Event("site-locale-request")),
        }}
      />
      <Hero
        config={{
          brand: true,
          locale: ru ? "ru" : "en",
          title: ru ? (
            <>
              Ясная картина.
              <br />
              <span>Надёжная сеть.</span>
            </>
          ) : (
            <>
              A clearer view.
              <br />
              <span>A stronger grid.</span>
            </>
          ),
          description: ru
            ? "Лазерный анализ газов. Интеллектуальная диагностика. Знайте состояние трансформатора. Предупреждайте отказы."
            : "Laser-based gas analysis. Intelligent diagnostics. Know your transformer's condition. Stay ahead of failure.",
          announcement: ru
            ? "Точность, которая защищает."
            : "Precision that protects.",
          action: {
            label: ru ? "Открыть Laser DGA" : "Explore Laser DGA",
            href: "#product",
          },
          image: "./assets/substation-960.webp",
          imageAlt: ru
            ? "Силовые трансформаторы на высоковольтной подстанции"
            : "Power transformers at a high-voltage electrical substation",
          imageCaption: ru
            ? "Экспертиза в лазерах. Решения для энергетики."
            : "Built on laser expertise. Designed for energy.",
          glow: true,
        }}
      />
    </>
  );
}
createRoot(document.getElementById("home-hero")!).render(<HomeHero />);
