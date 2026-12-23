"use client";

import React, { useState, useEffect } from "react";
import { Icon } from "@/components/ui/nautical-icon";
import {
  buildWhatsAppHref,
  trackWhatsAppClick,
} from "@/config/rf-facts.config";

export function FloatingWhatsappButton() {
  const [bubbleOpen, setBubbleOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!dismissed) setBubbleOpen(true);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [dismissed]);

  const waHref = buildWhatsAppHref(
    "Olá! Gostaria de receber o roteiro completo, fotos da lancha Triton 26 e consultar datas disponíveis.",
    "floating-whatsapp"
  );

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {bubbleOpen && !dismissed && (
        <div
          role="dialog"
          aria-label="Atendimento direto RF Turismo"
          className="w-72 sm:w-80 rounded-2xl bg-white text-[#0B2530] border border-[#0C6478]/20 shadow-2xl p-4"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="font-heading text-sm font-semibold text-[#0B2530]">
              Fale direto com a RF Turismo
            </p>
            <button
              type="button"
              onClick={() => {
                setBubbleOpen(false);
                setDismissed(true);
              }}
              aria-label="Fechar aviso do WhatsApp"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#4B6570] hover:bg-slate-100"
            >
              <Icon name="fechar" size={16} variant="solto" accentColor="#C86428" />
            </button>
          </div>
          <p className="mt-1.5 font-sans text-xs sm:text-sm text-[#4B6570] leading-relaxed">
            Receba o roteiro completo, fotos reais da lancha Triton 26 e a disponibilidade para a sua data.
          </p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            data-cta-origin="floating-popup"
            onClick={() => trackWhatsAppClick("floating-popup")}
            className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#C86428] hover:bg-[#B0531C] px-4 text-xs sm:text-sm font-semibold text-white transition-colors"
          >
            <span>Chamar no WhatsApp</span>
            <Icon name="seta-direita" size={16} variant="solto" accentColor="#F7D7BA" />
          </a>
        </div>
      )}

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        data-cta-origin="floating-button"
        onClick={() => trackWhatsAppClick("floating-button")}
        aria-label="Conversar com a RF Turismo pelo WhatsApp"
        className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#0B2530] hover:bg-[#C86428] text-white border border-[#F2A463]/40 shadow-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A463]"
      >
        <Icon name="contato-whatsapp" size={26} variant="solto" accentColor="#F2A463" />
      </a>
    </div>
  );
}
