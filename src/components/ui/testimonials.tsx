'use client';

import { motion } from "framer-motion";
import { Anchor, Compass, Ship, ShieldCheck, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { CTAButton } from "@/components/ui/cta-button";

const BOAT_SLIDES = [
  {
    id: "navegando",
    label: "Navegando",
    src: "/images/triton/hero-desktop-1.webp",
    alt: "Lancha Triton 26 da RF Turismo navegando em águas turquesas de Ubatuba",
  },
  {
    id: "interior",
    label: "Interior & Conforto",
    src: "/images/triton/triton-interna.webp",
    alt: "Interior da lancha Triton 26 com estofamento amplo, piso teka e cabine",
  },
  {
    id: "perfil",
    label: "Perfil Lateral",
    src: "/images/triton/triton-perfil.webp",
    alt: "Perfil lateral da lancha Triton 26 com motor Mercury 250 HP",
  },
  {
    id: "aerea",
    label: "Vista Aérea",
    src: "/images/triton/triton-aerea.webp",
    alt: "Vista aérea do cockpit espaçoso da lancha Triton 26 para 11 passageiros",
  },
] as const;

const BOAT_SPECS = [
  "Até 11 passageiros",
  "Motor Mercury 250 HP",
  "Solário de proa e toldo",
  "Cabine e piso teka",
] as const;

const TRIP_HIGHLIGHTS = [
  "Roteiro privativo no seu ritmo ou compartilhado",
  "Credenciamento oficial para Ilha das Couves",
  "Marinheiro habilitado e equipamentos de segurança",
  "Opção de churrasco a bordo sob consulta",
] as const;

export function TestimonialSectionDemo() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveSlide((curr) => (curr + 1) % BOAT_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section id="frota" className="w-full py-16 sm:py-24 relative scroll-mt-24">
      <div
        className="absolute bottom-0 left-0 right-0 h-32 md:h-48 pointer-events-none z-0"
        style={{
          background: "linear-gradient(to top, #FFFFFF 0%, transparent 100%)",
        }}
      />

      <div className="container mx-auto max-w-7xl px-6 md:px-12 lg:px-16 relative z-10">
        {/* Cabeçalho da seção */}
        <div className="text-left max-w-2xl mb-10 md:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0C6478]/20 bg-[#E4F6FA] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0C6478]">
            <Ship className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Embarcação Própria · Exclusiva</span>
          </span>
          <h2 className="mt-4 font-heading font-light tracking-[-0.025em] text-3xl md:text-5xl text-[#0B2530] leading-[1.08]">
            Conheça a Lancha Triton 26
          </h2>
          <p className="mt-3 text-base md:text-lg font-sans text-[#4B6570] leading-relaxed">
            Nossa lancha própria para até 11 passageiros — preparada para levar sua família ou grupo
            às ilhas e praias mais preservadas de Ubatuba com conforto e segurança.
          </p>
        </div>

        {/* Layout Produto Único: 1 imagem principal em fade suave (esquerda) + 2 cards de venda (direita) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Palco visual principal fixo com transição crossfade suave */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative lg:col-span-7 min-h-[340px] sm:min-h-[440px] lg:min-h-[540px] rounded-3xl overflow-hidden bg-[#0B2530] shadow-xl border border-[#0C6478]/10"
          >
            {BOAT_SLIDES.map((slide, idx) => (
              <img
                key={slide.id}
                src={slide.src}
                alt={slide.alt}
                loading={idx === 0 ? "eager" : "lazy"}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-in-out ${
                  idx === activeSlide ? "opacity-100 scale-100" : "opacity-0 scale-[1.02] pointer-events-none"
                }`}
              />
            ))}

            {/* Scrim suave apenas na base para leitura dos controles e legenda */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#06242E]/90 via-[#06242E]/40 to-transparent"
            />

            {/* Selo superior discreto */}
            <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#06242E]/80 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md border border-[#F2A463]/30">
                <Users className="h-3.5 w-3.5 text-[#F2A463]" aria-hidden="true" />
                <span>Até 11 lugares · 250 HP</span>
              </span>
              <span className="rounded-full bg-[#06242E]/65 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
                {activeSlide + 1} / {BOAT_SLIDES.length}
              </span>
            </div>

            {/* Legenda + seletores de ângulo na base */}
            <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 z-10 flex flex-col gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F2A463]">
                  Triton 26 · RF Turismo Ubatuba
                </p>
                <p className="font-heading text-xl sm:text-2xl font-light text-white">
                  {BOAT_SLIDES[activeSlide]?.label}
                </p>
              </div>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Ângulos da lancha Triton 26">
                {BOAT_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSlide(idx)}
                      className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                        isActive
                          ? "bg-[#C86428] text-white font-semibold shadow-sm"
                          : "bg-white/15 text-white/85 hover:bg-white/25 backdrop-blur-md"
                      }`}
                    >
                      {slide.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* 2 Cards laterais empilhados focados em vender a experiência do passeio */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Card 1: Conforto e estrutura da embarcação */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="flex-1 rounded-3xl border border-[#D4EBF1] bg-white p-6 sm:p-7 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E4F6FA] text-[#0C6478]">
                    <Anchor className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0C6478]">
                    Conforto a bordo
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-2xl font-light tracking-[-0.02em] text-[#0B2530]">
                  Espaço real para relaxar o dia inteiro no mar
                </h3>

                <p className="mt-3 text-sm sm:text-base font-sans leading-relaxed text-[#4B6570]">
                  A Triton 26 combina estabilidade, navegação rápida com motor Mercury 250 HP e um
                  cockpit amplo em piso teka. Conta com estofamento confortável, solário de proa para
                  tomar sol, toldo de sombra e cabine de apoio — ideal para famílias e grupos de até
                  11 pessoas.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                {BOAT_SPECS.map((spec) => (
                  <span
                    key={spec}
                    className="rounded-full bg-[#F2FAFC] border border-[#D4EBF1] px-3 py-1 text-xs font-medium text-[#0B2530]"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </motion.article>

            {/* Card 2: Venda do passeio + CTA direto */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="flex-1 rounded-3xl bg-[#0B2530] p-6 sm:p-7 text-white shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#C86428]/20 border border-[#F2A463]/30 text-[#F2A463]">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F2A463]">
                    Seu passeio, seu ritmo
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-2xl font-light tracking-[-0.02em] text-white">
                  Da Praia do Itaguá direto às águas cristalinas
                </h3>

                <ul className="mt-4 space-y-2.5 text-sm text-white/85 font-sans">
                  {TRIP_HIGHLIGHTS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2FB8D9]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <CTAButton
                  href="https://wa.me/5512996125606?text=Ol%C3%A1!%20Gostaria%20de%20reservar%20a%20lancha%20Triton%2026%20(11%20lugares)%20em%20Ubatuba."
                  variant="on-dark"
                  className="w-full justify-center"
                >
                  Reservar a Triton 26 no WhatsApp
                </CTAButton>
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
