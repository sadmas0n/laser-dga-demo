import ResponsiveHeroBanner from "./responsive-hero-banner";

export default function HeroDemo() {
  return (
    <ResponsiveHeroBanner
      showNavigation={false}
      logoUrl="./assets/logo.webp"
      backgroundImageUrl="./assets/substation-960.webp"
      showBadge={false}
      productImage={{
        src: "./assets/device.webp",
        alt: "Laser DGA online dissolved gas analyzer",
        width: 392,
        height: 900,
      }}
      title="Online dissolved gas analysis"
      titleLine2="for power transformers."
      titleId="product-heading"
      description="Laser-based gas measurement and MAYAK condition diagnostics."
      primaryButtonText="Discuss your installation"
      primaryButtonHref="./contacts.html"
      secondaryButtonText="View measurement specifications"
      secondaryButtonHref="#source-specifications"
      secondaryIcon="arrow"
      partners={[]}
      partnersTitle=""
    />
  );
}
