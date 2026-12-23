"use client";

import React from "react";
import { Icon } from "@/components/ui/nautical-icon";
import {
  REGULARIDADE_ITENS,
  GUIA_SEGURANCA_PERGUNTAS,
  buildWhatsAppHref,
  trackWhatsAppClick,
} from "@/config/rf-facts.config";

export function OperacaoRegularizadaSection() {
  const docsWaHref = buildWhatsAppHref(
    "Olá! Gostaria de receber o roteiro e conferir as informações de regularidade do passeio de lancha.",
    "operacao-regularizada"
  );

  return (
    <section
      id="regularidade"
      aria-labelledby="titulo-regularidade"
      className="w-full py-16 md:py-24 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
        {/* Cabeçalho da Seção */}
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C86428]">
            <Icon name="escudo-ancora" size={18} variant="solto" accentColor="#C86428" className="text-[#0B2530]" />
            <span>Operação Regularizada</span>
          </p>
          <h2
            id="titulo-regularidade"
            className="mt-3 font-heading font-light tracking-[-0.025em] text-3xl sm:text-4xl md:text-5xl text-[#0B2530] leading-[1.1]"
          >
            Operação regularizada, sem atalhos
          </h2>
          <p className="mt-4 font-sans text-base md:text-lg text-[#4B6570] leading-relaxed max-w-2xl">
            Antes de olhar só o preço de um passeio no mar, vale conferir quem tem documentação em dia. Na RF Turismo, cada etapa do embarque segue as normas de transporte de passageiros.
          </p>
        </div>

        {/* 5 Pilares Confirmados — Fundo Claro com Opção A (ícone solto) */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 border-t border-[#0C6478]/15 pt-10">
          {REGULARIDADE_ITENS.map((item) => (
            <div key={item.id} className="flex flex-col items-start gap-3">
              <Icon
                name={item.icon}
                size={32}
                variant="solto"
                accentColor="#C86428"
                className="text-[#0B2530]"
              />
              <h3 className="font-heading text-lg font-medium text-[#0B2530] leading-snug">
                {item.title}
              </h3>
              <p className="font-sans text-sm text-[#4B6570] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bloco Escuro (#0B2530) — Guia Educativo com Opção B (Anel de Vigia) */}
        <div
          id="guia-seguranca"
          className="mt-14 rounded-3xl bg-[#0B2530] text-white p-6 sm:p-10 md:p-12 shadow-xl border border-white/10"
        >
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-white/15">
            <div className="flex items-start gap-4 max-w-2xl">
              <Icon
                name="bussola"
                size={26}
                variant="vigia"
                accentColor="#F2A463"
                className="text-white mt-0.5"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F2A463]">
                  Guia do Passageiro
                </p>
                <h3 className="mt-1.5 font-heading font-light text-2xl sm:text-3xl tracking-[-0.02em] text-white leading-tight">
                  Como escolher um passeio de lancha com segurança
                </h3>
                <p className="mt-2 font-sans text-sm sm:text-base text-white/75 leading-relaxed">
                  Cinco perguntas objetivas que você pode fazer a qualquer operador em Ubatuba — e como a RF Turismo responde a cada uma.
                </p>
              </div>
            </div>

            <a
              href={docsWaHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cta-origin="operacao-regularizada"
              onClick={() => trackWhatsAppClick("operacao-regularizada")}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2.5 rounded-full bg-[#C86428] hover:bg-[#B0531C] px-6 text-sm font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A463]"
            >
              <span>Consultar documentação no WhatsApp</span>
              <Icon name="seta-direita" size={18} variant="solto" accentColor="#F7D7BA" />
            </a>
          </div>

          <div className="mt-6 divide-y divide-white/10">
            {GUIA_SEGURANCA_PERGUNTAS.map((row) => (
              <div
                key={row.numero}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start"
              >
                <div className="md:col-span-5 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#F2A463] tracking-widest shrink-0">
                    {row.numero}
                  </span>
                  <p className="font-heading text-base font-medium text-white leading-snug">
                    {row.pergunta}
                  </p>
                </div>
                <div className="md:col-span-7 flex items-start gap-3">
                  <Icon
                    name="check"
                    size={20}
                    variant="solto"
                    accentColor="#F2A463"
                    className="text-white mt-0.5"
                  />
                  <p className="font-sans text-sm sm:text-[15px] text-white/82 leading-relaxed">
                    {row.respostaRF}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
