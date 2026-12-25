"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/nautical-icon";
import {
  buildWhatsAppHref,
  trackWhatsAppClick,
} from "@/config/rf-facts.config";

const BOAT_SLIDES = [
  {
    id: "navegando",
    label: "Navegando em Ubatuba",
    src: "/images/triton/hero-desktop-1.webp",
    alt: "Lancha Triton 26 da RF Turismo navegando em águas claras de Ubatuba",
  },
  {
    id: "interior",
    label: "Interior e conforto",
    src: "/images/triton/triton-interna.webp",
    alt: "Interior da lancha Triton 26 com assentos amplos e cobertura",
  },
  {
    id: "perfil",
    label: "Perfil lateral",
    src: "/images/triton/triton-perfil.webp",
    alt: "Perfil lateral da lancha Triton 26 da RF Turismo",
  },
  {
    id: "aerea",
    label: "Vista aérea",
    src: "/images/triton/triton-aerea.webp",
    alt: "Vista aérea da lancha Triton 26 para até 11 passageiros",
  },
] as const;

const BOAT_HIGHLIGHTS = [
  { icon: "grupo" as const, text: "Capacidade para até 11 passageiros" },
  { icon: "escudo-ancora" as const, text: "Regularizada para transporte de passageiros" },
  { icon: "bone-capitao" as const, text: "Conduzida por marinheiros habilitados MAC e ESEP" },
  { icon: "churrasqueira" as const, text: "Churrasco a bordo opcional — somente privativo (+ R$ 200 pelo preparo)" },
] as const;

export function TestimonialSectionDemo() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveSlide((curr) => (curr + 1) % BOAT_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const tritonHref = buildWhatsAppHref(
    "Olá! Gostaria de receber mais fotos e consultar datas disponíveis na lancha Triton 26.",
    "triton-26"
  );

  return (
    <section
      id="frota"
      aria-labelledby="titulo-triton"
      className="w-full py-16 sm:py-24 relative scroll-mt-24"
    >
      <div className="container mx-auto max-w-7xl px-6 md:px-12 lg:px-16 relative z-10">
        <div className="text-left max-w-2xl mb-10 md:mb-12">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C86428]">
            <Icon name="lancha" size={18} variant="solto" accentColor="#C86428" className="text-[#0B2530]" />
            <span>Sobre a RF Turismo &amp; Nossa Lancha</span>
          </p>
          <h2
            id="titulo-triton"
            className="mt-3 font-heading font-light tracking-[-0.025em] text-3xl md:text-5xl text-[#0B2530] leading-[1.08]"
          >
            A lancha Triton 26, preparada para até 11 pessoas
          </h2>
          <p className="mt-3 text-base md:text-lg font-sans text-[#4B6570] leading-relaxed">
            Embarcação própria da RF Turismo, regularizada para transporte de passageiros em Ubatuba — ideal para famílias, casais ou grupos que buscam conforto e condução responsável.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Palco visual da Triton 26 */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative lg:col-span-7 min-h-[340px] sm:min-h-[440px] lg:min-h-[500px] rounded-3xl overflow-hidden bg-[#0B2530] shadow-xl border border-[#0C6478]/10"
          >
            {BOAT_SLIDES.map((slide, idx) => (
              <img
                key={slide.id}
                src={slide.src}
                alt={slide.alt}
                loading={idx === 0 ? "eager" : "lazy"}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-in-out ${
                  idx === activeSlide
                    ? "opacity-100"
                    : "opacity-0 pointer-events-none"
                }`}
              />
            ))}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#06242E]/90 via-[#06242E]/35 to-transparent"
            />

            <div className="absolute bottom-5 left-5 right-5 z-10 flex items-center justify-between gap-4">
              <span className="font-heading text-sm sm:text-base text-white font-medium">
                {BOAT_SLIDES[activeSlide].label}
              </span>
              <div className="flex items-center gap-2">
                {BOAT_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Ver foto: ${slide.label}`}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === activeSlide
                        ? "w-7 bg-[#F2A463]"
                        : "w-2.5 bg-white/45 hover:bg-white/75"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Card escuro (#0B2530) de informações e CTA com Opção B (Vigia) */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-[#0B2530] text-white p-7 sm:p-9 shadow-xl border border-white/10">
            <div>
              <div className="flex items-center gap-3.5 mb-5">
                <Icon
                  name="ancora"
                  size={24}
                  variant="vigia"
                  accentColor="#F2A463"
                  className="text-white"
                />
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F2A463]">
                  Triton 26 · Operação Própria
                </span>
              </div>

              <h3 className="font-heading font-light text-2xl sm:text-3xl text-white leading-snug">
                Conforto, estabilidade e transparência antes de embarcar
              </h3>

              <ul className="mt-6 space-y-4">
                {BOAT_HIGHLIGHTS.map((item) => (
                  <li key={item.text} className="flex items-start gap-3.5 text-sm sm:text-[15px] text-white/85 font-sans">
                    <Icon
                      name={item.icon}
                      size={20}
                      variant="solto"
                      accentColor="#F2A463"
                      className="text-white mt-0.5"
                    />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15">
              <a
                href={tritonHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cta-origin="triton-26"
                onClick={() => trackWhatsAppClick("triton-26")}
                className="inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-[#C86428] hover:bg-[#B0531C] px-6 text-sm sm:text-base font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A463]"
              >
                <Icon name="contato-whatsapp" size={19} variant="solto" accentColor="#F7D7BA" />
                <span>Receber fotos e roteiro no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
