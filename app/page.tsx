import Hero from "@/components/Hero";
import ClientLogos from "@/components/ClientLogos";
import Statement from "@/components/Statement";
import CostSection from "@/components/CostSection";
import Services from "@/components/Services";
import FullReveal from "@/components/FullReveal";
import Work from "@/components/Work";
import Identities from "@/components/Identities";
import CoverArt from "@/components/CoverArt";
import TeamCarousel from "@/components/TeamCarousel";
import StoreTeaser from "@/components/StoreTeaser";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientLogos />
      <Statement />
      <CostSection />
      <Services />
      <FullReveal />
      <Work />
      <Identities />
      <CoverArt />
      <TeamCarousel />
      <StoreTeaser />
      <CTA />
    </>
  );
}
