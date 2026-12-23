import { HeroSection } from "@/components/sections/hero-section";
import { StatsCardSection } from "@/components/ui/stats-card-section";
import { OperacaoRegularizadaSection } from "@/components/sections/operacao-regularizada-section";
import { TestimonialSectionDemo } from "@/components/ui/testimonials";
import { GallerySlider } from "@/components/sections/gallery-slider";
import { RoteiroNauticoSection } from "@/components/sections/roteiro-nautico-section";
import { FeatureGrid } from "@/components/ui/feature-grid-enterprise-grade";
import { PricingSection } from "@/components/sections/pricing-section";
import { ClientGallerySection } from "@/components/sections/client-gallery-section";
import { FaqSection } from "@/components/sections/faq-section";
import { FooterSection } from "@/components/sections/footer-section";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <main id="conteudo-principal" className="flex flex-col flex-1">
        <StatsCardSection />
        <div
          id="gradient-wrapper"
          style={{
            background: `linear-gradient(180deg,
              #FFFFFF  0%,
              #F2FAFC 18%,
              #FFFFFF 36%,
              #F2FAFC 56%,
              #FFFFFF 76%,
              #F2FAFC 90%,
              #FFFFFF 100%
            )`,
          }}
        >
          <OperacaoRegularizadaSection />
          <TestimonialSectionDemo />
          <GallerySlider />
          <RoteiroNauticoSection />
          <FeatureGrid />
          <PricingSection />
          <ClientGallerySection />
          <FaqSection />
        </div>
      </main>
      <FooterSection />
    </div>
  );
}
