"use client";

import { Icon } from "@/components/ui/nautical-icon";

export default function StatsCardSection() {
  return (
    <section
      aria-label="Indicadores de operação regularizada"
      className="py-10 md:py-14 border-b border-[#0C6478]/10 bg-white"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:divide-x md:divide-[#0C6478]/15">
          {/* Item 1 — Operação regularizada */}
          <div className="flex items-start gap-4 md:pr-6">
            <Icon
              name="certificado-alvara"
              size={28}
              variant="solto"
              accentColor="#C86428"
              className="text-[#0B2530] mt-0.5"
            />
            <div>
              <p className="font-heading text-lg font-medium text-[#0B2530] leading-snug">
                Operadora regularizada
              </p>
              <p className="mt-1 font-sans text-sm text-[#4B6570] leading-relaxed">
                Alvará da Prefeitura e embarcação regularizada para transporte de passageiros.
              </p>
            </div>
          </div>

          {/* Item 2 — Marinheiros MAC e ESEP */}
          <div className="flex items-start gap-4 md:px-6">
            <Icon
              name="bone-capitao"
              size={28}
              variant="solto"
              accentColor="#C86428"
              className="text-[#0B2530] mt-0.5"
            />
            <div>
              <p className="font-heading text-lg font-medium text-[#0B2530] leading-snug">
                Marinheiros MAC e ESEP
              </p>
              <p className="mt-1 font-sans text-sm text-[#4B6570] leading-relaxed">
                Tripulação habilitada conduzindo a lancha Triton 26 para até 11 pessoas.
              </p>
            </div>
          </div>

          {/* Item 3 — Transparência */}
          <div className="flex items-start gap-4 md:pl-6">
            <Icon
              name="escudo-ancora"
              size={28}
              variant="solto"
              accentColor="#C86428"
              className="text-[#0B2530] mt-0.5"
            />
            <div>
              <p className="font-heading text-lg font-medium text-[#0B2530] leading-snug">
                Documentação verificável
              </p>
              <p className="mt-1 font-sans text-sm text-[#4B6570] leading-relaxed">
                Roteiro, fotos reais da lancha e comprovação disponíveis no WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { StatsCardSection };
