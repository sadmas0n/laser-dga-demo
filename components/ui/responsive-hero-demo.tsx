import ResponsiveHeroBanner from "./responsive-hero-banner";

export default function HeroDemo() {
  return (
    <ResponsiveHeroBanner
      showNavigation={false}
      logoUrl="./assets/logo.webp"
      backgroundImageUrl="./assets/substation-960.webp"
      badgeLabel="LASER DGA"
      badgeText="Laser DGA / Online gas analyzer"
      title="Online dissolved gas analysis"
      titleLine2="for power transformers."
      titleId="product-heading"
      description="Laser-based gas measurement and MAYAK condition diagnostics."
      supportingText="Laser-based gas analysis. Intelligent diagnostics. Know your transformer's condition. Stay ahead of failure."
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
