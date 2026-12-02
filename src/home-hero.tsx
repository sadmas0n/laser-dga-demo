import HomeSourceContent from "@/components/ui/home-source-content";
import { createPortal } from "react-dom";
import { createRoot } from "react-dom/client";
import FooterSection from "@/components/ui/footer";
import { Hero, Navigation } from "@/components/ui/saa-s-template";
import { siteLinks } from "./site-navigation";
import "./main.js";
function HomeHero() {
  return (
    <>
      <Navigation config={{ locale: "en", links: siteLinks("en", "index") }} />
      <Hero
        config={{
          brand: true,
          locale: "en",
          title: (
            <>
              A clearer view.
              <br />
              <span>A stronger grid.</span>
            </>
          ),
          description:
            "Laser-based gas analysis. Intelligent diagnostics. Know your transformer's condition. Stay ahead of failure.",
          announcement: "Precision that protects.",
          action: { label: "Explore Laser DGA", href: "#product" },
          image: "./assets/substation-960.webp",
          imageAlt:
            "Power transformers at a high-voltage electrical substation",
          imageCaption: "Built on laser expertise. Designed for energy.",
          glow: true,
        }}
      />
      <HomeSourceContent />
      {createPortal(<FooterSection />, document.getElementById("site-footer")!)}
    </>
  );
}
createRoot(document.getElementById("home-hero")!).render(<HomeHero />);
