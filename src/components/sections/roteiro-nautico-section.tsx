"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Icon } from "@/components/ui/nautical-icon";
import { AvisoCouves } from "@/components/ui/aviso-couves";
import { ROTEIRO_PARADAS } from "@/config/rf-facts.config";

export function RoteiroNauticoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 65%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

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
            Cinco paradas selecionadas entre águas cristalinas, fendas rochosas, Mata Atlântica e pausa pé na areia. A sequência exata é confirmada pelo marinheiro conforme maré e condições do dia.
          </p>
        </div>

        {/* Linha do tempo estilo carta náutica (única interação de destaque no scroll) */}
        <div className="relative mt-14">
          {/* Linha pontilhada de base (desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[23px] left-6 right-6 h-px border-t-2 border-dashed border-[#0C6478]/25"
          />
          {/* Linha de rota ativa que se desenha no scroll (respeita prefers-reduced-motion) */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleX: prefersReduced ? 1 : lineScale,
              transformOrigin: "left center",
            }}
            className="hidden lg:block absolute top-[22px] left-6 right-6 h-[3px] bg-gradient-to-r from-[#0C6478] via-[#2FB8D9] to-[#C86428] rounded-full"
          />

          {/* 5 Marcos na Carta Náutica */}
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {ROTEIRO_PARADAS.map((parada) => (
              <li
                key={parada.slug}
                className="relative flex flex-col bg-white rounded-2xl border border-[#0C6478]/12 p-5 shadow-sm"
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

        {/* Cards Visuais das 5 Paradas (preservando os cards de praias sem remover) */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {ROTEIRO_PARADAS.map((parada) => (
            <article
              key={`card-${parada.slug}`}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#0C6478]/15 bg-white shadow-sm"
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
                  /* Bloco provisório honesto para Praia da Almada até foto real ser enviada (P-10) */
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
                    <span className="mt-1 font-sans text-xs text-white/70">
                      Pausa para almoço pé na areia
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
