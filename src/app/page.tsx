import { HeroSection } from "@/components/sections/hero-section";
import { FeatureSection } from "@/components/sections/feature-section";
import { IslandsSection } from "@/components/sections/islands-section";
import { Stats } from "@/components/ui/stats-section-with-text";
import { GallerySlider } from "@/components/sections/gallery-slider";
import { ServicesSection } from "@/components/sections/services-section";
import { TestimonialSectionDemo } from "@/components/ui/testimonials";
import { FaqSection } from "@/components/sections/faq-section";
import { FooterSection } from "@/components/sections/footer-section";
import { FeatureGrid } from "@/components/ui/feature-grid-enterprise-grade";
import { ClientGallerySection } from "@/components/sections/client-gallery-section";
import { StatsCardSection } from "@/components/ui/stats-card-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { AnimatedTestimonialsBasic } from "@/components/ui/animated-testimonials";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <main id="conteudo-principal" className="flex flex-col flex-1">
      {/*
       * ═══ GRADIENT WRAPPER ════════════════════════════════════════════
       * Envolve TODAS as seções entre StatsCardSection e AnimatedTestimonials.
       * Gradiente em % (não px) → estica para cobrir a altura real do wrapper,
       * eliminando o desalinhamento estrutural do repeating-gradient em pixels.
       * Hero, LogoMarquee e Footer ficam FORA deste wrapper.
       * ════════════════════════════════════════════════════════════════ */}
      <div
        id="gradient-wrapper"
        style={{
          background: `linear-gradient(180deg,
            #FFFFFF  0%,
            #E4F6FA 15%,
            #FFFFFF 28%,
            #E4F6FA 42%,
            #FFFFFF 55%,
            #E4F6FA 70%,
            #FFFFFF 83%,
            #E4F6FA 92%,
            #FFFFFF 100%
          )`,
        }}
      >
        <StatsCardSection />
        <Stats />
        <TestimonialSectionDemo />
        <GallerySlider />
        <FeatureSection />
        <FeatureGrid />
        <IslandsSection />
        <ServicesSection />
        <PricingSection />

        <ClientGallerySection />

        <FaqSection />
        <AnimatedTestimonialsBasic />
      </div>
      </main>
      <FooterSection />
    </div>
  );
}
