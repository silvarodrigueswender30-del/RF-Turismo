"use client";

import React from "react";
import { Icon } from "@/components/ui/nautical-icon";
import { AvisoCouves } from "@/components/ui/aviso-couves";
import {
  VALORES_DATA,
  buildWhatsAppHref,
  trackWhatsAppClick,
} from "@/config/rf-facts.config";

export function PricingSection() {
  const compartilhadoHref = buildWhatsAppHref(
    "Olá! Gostaria de consultar vagas e valores para o passeio compartilhado de lancha em Ubatuba.",
    "valores-compartilhado"
  );
  const privativoHref = buildWhatsAppHref(
    "Olá! Gostaria de consultar datas e valores para o passeio privativo na lancha Triton 26 em Ubatuba.",
    "valores-privativo"
  );

  return (
    <section
      id="valores"
      aria-labelledby="titulo-valores"
      className="w-full bg-white py-16 md:py-24 scroll-mt-24"
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Cabeçalho */}
        <div className="max-w-3xl mb-12">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C86428]">
            <Icon name="calendario" size={18} variant="solto" accentColor="#C86428" className="text-[#0B2530]" />
            <span>Transparência</span>
          </p>
          <h2
            id="titulo-valores"
            className="mt-3 font-heading font-light text-3xl sm:text-4xl md:text-5xl text-[#0B2530] leading-[1.1] tracking-tight"
          >
            Modalidades e valores de referência
          </h2>
          <p className="mt-4 font-sans text-base md:text-lg text-[#4B6570] leading-relaxed">
            Escolha entre reservar por assento no passeio compartilhado ou fechar a lancha Triton 26 para o seu grupo.
          </p>
        </div>

        {/* 2 Cartões: Compartilhado (Claro + Opção A) e Privativo (Escuro + Opção B) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Cartão 1 — Compartilhado */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#0C6478]/20 bg-[#F7FBFC] p-7 sm:p-9 shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <Icon
                  name="grupo"
                  size={30}
                  variant="solto"
                  accentColor="#C86428"
                  className="text-[#0B2530]"
                />
                <span className="rounded-full bg-white border border-[#0C6478]/15 px-3 py-1 text-xs font-medium text-[#0C6478]">
                  Por assento
                </span>
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-light text-[#0B2530]">
                {VALORES_DATA.compartilhado.titulo}
              </h3>
              <p className="mt-1.5 font-sans text-sm text-[#4B6570]">
                {VALORES_DATA.compartilhado.subtitulo}
              </p>

              <div className="mt-6 pb-6 border-b border-[#0C6478]/15">
                <p className="font-heading text-3xl sm:text-4xl font-light text-[#0B2530] tracking-tight">
                  {VALORES_DATA.compartilhado.faixaPrincipal}
                </p>
                <p className="mt-1 font-sans text-sm text-[#4B6570]">
                  {VALORES_DATA.compartilhado.unidade}
                </p>
              </div>

              <ul className="mt-6 space-y-3.5">
                {VALORES_DATA.compartilhado.itens.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] text-[#2E4852] font-sans">
                    <Icon name="check" size={18} variant="solto" accentColor="#C86428" className="text-[#0B2530] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-xl border border-[#0C6478]/15 bg-white px-4 py-3 font-sans text-xs sm:text-sm text-[#4B6570] leading-relaxed">
                {VALORES_DATA.compartilhado.observacao}
              </p>
            </div>

            <div className="mt-8 pt-2">
              <a
                href={compartilhadoHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cta-origin="valores-compartilhado"
                onClick={() => trackWhatsAppClick("valores-compartilhado")}
                className="inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-[#0B2530] hover:bg-[#063A45] px-6 text-sm sm:text-base font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C86428]"
              >
                <Icon name="contato-whatsapp" size={19} variant="solto" accentColor="#F2A463" />
                <span>Consultar vagas no WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Cartão 2 — Privativo */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0B2530] text-white p-7 sm:p-9 shadow-xl">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <Icon
                  name="leme"
                  size={26}
                  variant="vigia"
                  accentColor="#F2A463"
                  className="text-white"
                />
                <span className="rounded-full bg-[#C86428]/25 border border-[#F2A463]/35 px-3 py-1 text-xs font-semibold text-[#F7D7BA]">
                  Lancha fechada · Até 11 pessoas
                </span>
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-light text-white">
                {VALORES_DATA.privativo.titulo}
              </h3>
              <p className="mt-1.5 font-sans text-sm text-white/75">
                {VALORES_DATA.privativo.subtitulo}
              </p>

              {/* Faixas de referência do Privativo (sem valores inventados para 5–9) */}
              <div className="mt-6 space-y-2.5 pb-6 border-b border-white/15">
                {VALORES_DATA.privativo.faixas.map((f) => (
                  <div
                    key={f.grupo}
                    className="flex items-center justify-between gap-4 rounded-xl bg-white/5 border border-white/10 px-4 py-3"
                  >
                    <span className="font-sans text-sm text-white/85">{f.grupo}</span>
                    <span className="font-heading text-base sm:text-lg font-medium text-[#F7D7BA]">
                      {f.valor}
                    </span>
                  </div>
                ))}
              </div>

              <ul className="mt-6 space-y-3.5">
                {VALORES_DATA.privativo.itens.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] text-white/85 font-sans">
                    <Icon name="check" size={18} variant="solto" accentColor="#F2A463" className="text-white mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-2">
              <a
                href={privativoHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cta-origin="valores-privativo"
                onClick={() => trackWhatsAppClick("valores-privativo")}
                className="inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-[#C86428] hover:bg-[#B0531C] px-6 text-sm sm:text-base font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A463]"
              >
                <Icon name="contato-whatsapp" size={19} variant="solto" accentColor="#F7D7BA" />
                <span>Consultar data no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Faixa Adicionais e Informações */}
        <div className="mt-8 rounded-2xl border border-[#0C6478]/15 bg-white p-6 sm:p-7">
          <h3 className="font-heading text-lg font-medium text-[#0B2530] mb-5">
            Adicionais e informações importantes
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VALORES_DATA.adicionais.map((add) => (
              <div key={add.titulo} className="flex items-start gap-3.5">
                <Icon
                  name={add.icon}
                  size={24}
                  variant="solto"
                  accentColor="#C86428"
                  className="text-[#0B2530] mt-0.5"
                />
                <div>
                  <p className="font-heading text-sm sm:text-base font-medium text-[#0B2530]">
                    {add.titulo}
                  </p>
                  <p className="mt-1 font-sans text-xs sm:text-sm text-[#4B6570] leading-relaxed">
                    {add.texto}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Aviso de Valores de Referência */}
        <p className="mt-5 font-sans text-xs sm:text-sm text-[#4B6570] leading-relaxed">
          {VALORES_DATA.avisoReferencia}
        </p>

        {/* Nota discreta de Couves */}
        <div className="mt-6">
          <AvisoCouves />
        </div>
      </div>
    </section>
  );
}

export default PricingSection;
