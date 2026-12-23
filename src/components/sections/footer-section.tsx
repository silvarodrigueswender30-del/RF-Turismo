"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/nautical-icon";
import {
  RF_CONTACT,
  buildWhatsAppHref,
  trackWhatsAppClick,
} from "@/config/rf-facts.config";

export function FooterSection() {
  const footerWaHref = buildWhatsAppHref(
    "Olá! Quero receber o roteiro completo e consultar datas disponíveis com a RF Turismo.",
    "footer"
  );

  const topFadeMask = [
    "linear-gradient(",
    "to bottom,",
    "transparent 0%,",
    "rgba(0,0,0,0.2) 10%,",
    "rgba(0,0,0,0.55) 22%,",
    "rgba(0,0,0,0.85) 34%,",
    "black 42%,",
    "black 100%",
    ")",
  ].join(" ");

  return (
    <footer id="contato" className="relative w-full overflow-hidden bg-transparent text-white scroll-mt-24">
      <div
        className="absolute inset-0 z-0"
        style={{
          WebkitMaskImage: topFadeMask,
          maskImage: topFadeMask,
          WebkitMaskSize: "100% 100%",
          maskSize: "100% 100%",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
        }}
      >
        <Image
          src="/images/hero-2.avif"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="object-cover object-center"
          quality={75}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(6,36,46,0.72) 0%, rgba(6,36,46,0.88) 40%, rgba(6,36,46,0.96) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 pt-24 pb-8">
        <div className="flex flex-col gap-12 md:gap-14">
          {/* Cabeçalho do Rodapé + CTA final */}
          <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/15 pb-10">
            <div>
              <h2 className="font-heading font-light text-3xl sm:text-5xl tracking-tight mb-2">
                {RF_CONTACT.brandName}
              </h2>
              <p className="font-sans text-base sm:text-lg text-white/80 font-light">
                Passeios de lancha em Ubatuba · Operação regularizada
              </p>
            </div>
            <a
              href={footerWaHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cta-origin="footer-cta"
              onClick={() => trackWhatsAppClick("footer-cta")}
              className="inline-flex h-13 shrink-0 items-center justify-center gap-2.5 rounded-full bg-[#C86428] hover:bg-[#B0531C] px-7 text-sm sm:text-base font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A463]"
            >
              <Icon name="contato-whatsapp" size={19} variant="solto" accentColor="#F7D7BA" />
              <span>Receber roteiro no WhatsApp</span>
            </a>
          </div>

          {/* Grid de Colunas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 lg:gap-14">
            {/* Navegação */}
            <div className="flex flex-col gap-4">
              <h3 className="font-heading text-lg text-[#F2A463] flex items-center gap-2.5">
                <Icon name="rosa-dos-ventos" size={20} variant="solto" accentColor="#F2A463" className="text-white" />
                <span>Navegação</span>
              </h3>
              <ul className="font-sans text-white/80 space-y-2.5 text-sm sm:text-base">
                <li><a href="#regularidade" className="hover:text-white transition-colors">Operação regularizada</a></li>
                <li><a href="#frota" className="hover:text-white transition-colors">Lancha Triton 26</a></li>
                <li><a href="#roteiro" className="hover:text-white transition-colors">O roteiro</a></li>
                <li><a href="#valores" className="hover:text-white transition-colors">Modalidades e valores</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">Perguntas frequentes</a></li>
              </ul>
            </div>

            {/* Contato */}
            <div className="flex flex-col gap-4">
              <h3 className="font-heading text-lg text-[#F2A463] flex items-center gap-2.5">
                <Icon name="ancora" size={20} variant="solto" accentColor="#F2A463" className="text-white" />
                <span>Contato</span>
              </h3>
              <div className="font-sans text-white/80 space-y-3.5 text-sm sm:text-base">
                <p className="leading-relaxed flex items-start gap-2.5">
                  <Icon name="mapa-pin" size={18} variant="solto" accentColor="#F2A463" className="text-white mt-1" />
                  <span>{RF_CONTACT.endereco}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Icon name="contato-whatsapp" size={18} variant="solto" accentColor="#F2A463" className="text-white" />
                  <a
                    href={footerWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta-origin="footer-phone"
                    onClick={() => trackWhatsAppClick("footer-phone")}
                    className="hover:text-white transition-colors"
                  >
                    {RF_CONTACT.whatsappDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Icon name="camera" size={18} variant="solto" accentColor="#F2A463" className="text-white" />
                  <a
                    href={RF_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {RF_CONTACT.instagramHandle}
                  </a>
                </p>
              </div>
            </div>

            {/* Mapa */}
            <div className="col-span-1 sm:col-span-2 flex flex-col w-full h-full">
              <h3 className="font-heading text-lg mb-3 text-white flex items-center gap-2.5">
                <Icon name="mapa-pin" size={20} variant="solto" accentColor="#F2A463" className="text-white" />
                <span>Local de Embarque</span>
              </h3>
              <div className="w-full aspect-video rounded-2xl border border-white/15 bg-[#0B2530] p-2 shadow-xl">
                <iframe
                  src="https://maps.google.com/maps?q=Av.%20Leovigildo%20Dias%20Vieira%2C%20810%20-%20Itagu%C3%A1%2C%20Ubatuba%20-%20SP%2C%2011688-600&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização de embarque da RF Turismo na Praia do Itaguá, Ubatuba"
                  className="rounded-xl w-full h-full"
                />
              </div>
            </div>
          </div>

          {/* Barra Legal */}
          <div className="border-t border-white/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-white/65 font-sans">
            <p>© {new Date().getFullYear()} {RF_CONTACT.brandName} · Ubatuba, SP.</p>
            <div className="flex flex-wrap items-center gap-5">
              <Link href="/politica-de-privacidade" className="hover:text-white transition-colors">
                Política de Privacidade
              </Link>
              <Link href="/termos-de-uso" className="hover:text-white transition-colors">
                Termos de Uso
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
