"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Icon } from "@/components/ui/nautical-icon";
import { AvisoCouves } from "@/components/ui/aviso-couves";
import { ROTEIRO_PARADAS } from "@/config/rf-facts.config";

/**
 * Auto-scroll horizontal suave e lento no mobile (< 1024px) que pausa imediatamente
 * quando o usuário toca ou arrasta para explorar os cards.
 */
function useGentleMobileAutoScroll(
  ref: React.RefObject<HTMLDivElement | HTMLOListElement | null>,
  paused: boolean,
  disabled: boolean,
  stepMs = 4800
) {
  useEffect(() => {
    if (paused || disabled) return;
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 1023px)");
    if (!mq.matches) return;

    const timer = window.setInterval(() => {
      const el = ref.current;
      if (!el || !mq.matches) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 10) return;

      const cardWidth = el.firstElementChild
        ? (el.firstElementChild as HTMLElement).offsetWidth + 16
        : 280;
      const next = el.scrollLeft + cardWidth;
      if (next >= maxScroll - 8) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollTo({ left: next, behavior: "smooth" });
      }
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [ref, paused, disabled, stepMs]);
}

export function RoteiroNauticoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineScrollRef = useRef<HTMLOListElement>(null);
  const cardsScrollRef = useRef<HTMLDivElement>(null);
  const [timelinePaused, setTimelinePaused] = useState(false);
  const [cardsPaused, setCardsPaused] = useState(false);

  const prefersReduced = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 65%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  useGentleMobileAutoScroll(timelineScrollRef, timelinePaused, prefersReduced, 4600);
  useGentleMobileAutoScroll(cardsScrollRef, cardsPaused, prefersReduced, 5200);

  return (
    <section
      id="roteiro"
      ref={sectionRef}
      aria-labelledby="titulo-roteiro"
      className="relative w-full py-16 md:py-24 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
        {/* Cabeçalho */}
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C86428]">
            <Icon name="carta-nautica" size={18} variant="solto" accentColor="#C86428" className="text-[#0B2530]" />
            <span>Roteiro Náutico · Ubatuba</span>
          </p>
          <h2
            id="titulo-roteiro"
            className="mt-3 font-heading font-light tracking-[-0.025em] text-3xl sm:text-4xl md:text-5xl text-[#0B2530] leading-[1.1]"
          >
            O roteiro pelas ilhas e piscinas naturais
          </h2>
          <p className="mt-4 font-sans text-base md:text-lg text-[#4B6570] leading-relaxed max-w-2xl">
            Cinco paradas selecionadas entre águas cristalinas, formações rochosas, Mata Atlântica e pausa pé na areia. A sequência exata é confirmada pelo marinheiro conforme maré e condições do dia.
          </p>
        </div>

        {/* Dica discreta de arraste no mobile */}
        <div className="mt-8 flex items-center justify-between lg:hidden text-xs font-medium text-[#0C6478]">
          <span>5 paradas do roteiro</span>
          <span className="inline-flex items-center gap-1.5 text-[#C86428]">
            <span>Arraste para o lado</span>
            <Icon name="seta-direita" size={15} variant="solto" accentColor="#C86428" />
          </span>
        </div>

        {/* Linha do tempo estilo carta náutica (carrossel lento no mobile, 5 colunas no desktop) */}
        <div className="relative mt-4 lg:mt-14">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[23px] left-6 right-6 h-px border-t-2 border-dashed border-[#0C6478]/25"
          />
          <motion.div
            aria-hidden="true"
            style={{
              scaleX: prefersReduced ? 1 : lineScale,
              transformOrigin: "left center",
            }}
            className="hidden lg:block absolute top-[22px] left-6 right-6 h-[3px] bg-gradient-to-r from-[#0C6478] via-[#2FB8D9] to-[#C86428] rounded-full"
          />

          <ol
            ref={timelineScrollRef}
            onTouchStart={() => setTimelinePaused(true)}
            onMouseEnter={() => setTimelinePaused(true)}
            onMouseLeave={() => setTimelinePaused(false)}
            className="flex overflow-x-auto gap-4 pb-4 -mx-6 px-6 snap-x snap-mandatory scroll-smooth scrollbar-hide lg:grid lg:grid-cols-5 lg:gap-6 lg:overflow-visible lg:pb-0 lg:mx-0 lg:px-0"
          >
            {ROTEIRO_PARADAS.map((parada) => (
              <li
                key={parada.slug}
                className="relative flex flex-col bg-white rounded-2xl border border-[#0C6478]/12 p-5 shadow-sm shrink-0 w-[78vw] sm:w-[46vw] lg:w-auto snap-start"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B2530] text-white font-mono text-xs tracking-widest shadow-sm">
                    {parada.ordem}
                  </span>
                  <Icon
                    name={parada.icon}
                    size={26}
                    variant="solto"
                    accentColor="#C86428"
                    className="text-[#0B2530]"
                  />
                </div>

                <span
                  className={
                    parada.tagDestaque === "alerta"
                      ? "inline-block self-start rounded-full bg-[#FDF3EB] border border-[#C86428]/30 px-2.5 py-0.5 text-[11px] font-semibold text-[#9A4918] mb-2.5"
                      : parada.tagDestaque === "opcional"
                        ? "inline-block self-start rounded-full bg-[#E4F6FA] border border-[#0C6478]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#0C6478] mb-2.5"
                        : "inline-block self-start rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-[#3B5560] mb-2.5"
                  }
                >
                  {parada.tag}
                </span>

                <h3 className="font-heading text-lg font-medium text-[#0B2530] leading-snug">
                  {parada.nome}
                </h3>
                <p className="mt-2 font-sans text-sm text-[#4B6570] leading-relaxed">
                  {parada.resumo}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Dica discreta de arraste para os cards de fotos no mobile */}
        <div className="mt-8 flex items-center justify-between lg:hidden text-xs font-medium text-[#0C6478]">
          <span>Conheça cada parada</span>
          <span className="inline-flex items-center gap-1.5 text-[#C86428]">
            <span>Arraste para ver mais</span>
            <Icon name="seta-direita" size={15} variant="solto" accentColor="#C86428" />
          </span>
        </div>

        {/* Cards Visuais das 5 Paradas (carrossel lento no mobile, 5 colunas no desktop) */}
        <div
          ref={cardsScrollRef}
          onTouchStart={() => setCardsPaused(true)}
          onMouseEnter={() => setCardsPaused(true)}
          onMouseLeave={() => setCardsPaused(false)}
          className="mt-4 lg:mt-12 flex overflow-x-auto gap-4 pb-4 -mx-6 px-6 snap-x snap-mandatory scroll-smooth scrollbar-hide lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:pb-0 lg:mx-0 lg:px-0"
        >
          {ROTEIRO_PARADAS.map((parada) => (
            <article
              key={`card-${parada.slug}`}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#0C6478]/15 bg-white shadow-sm shrink-0 w-[80vw] sm:w-[48vw] lg:w-auto snap-start"
            >
              <div className="relative h-56 w-full overflow-hidden bg-[#0B2530]">
                {parada.image ? (
                  <img
                    src={parada.image}
                    alt={parada.alt}
                    loading="eager"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center text-white bg-[radial-gradient(ellipse_at_top,#124958_0%,#0B2530_75%)]">
                    <Icon
                      name="mesa-almoco"
                      size={28}
                      variant="vigia"
                      accentColor="#F2A463"
                      className="text-white mb-3"
                    />
                    <span className="font-heading text-base font-medium text-white">
                      {parada.nome}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-heading text-base font-medium text-[#0B2530]">
                    {parada.nome}
                  </h4>
                  <p className="mt-1.5 font-sans text-xs sm:text-sm text-[#4B6570] leading-relaxed">
                    {parada.detalhe}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Componente único <AvisoCouves /> */}
        <div className="mt-8">
          <AvisoCouves />
        </div>
      </div>
    </section>
  );
}
