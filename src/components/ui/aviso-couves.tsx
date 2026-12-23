import React from "react";
import { COUVES_DESEMBARQUE_ATIVO } from "@/config/rf-facts.config";
import { Icon } from "@/components/ui/nautical-icon";
import { cn } from "@/lib/utils";

interface AvisoCouvesProps {
  className?: string;
  tone?: "light" | "dark";
}

/**
 * Componente único e centralizado para a nota informativa sobre a Ilha das Couves.
 * Controlado pela flag booleana COUVES_DESEMBARQUE_ATIVO em src/config/rf-facts.config.ts.
 */
export function AvisoCouves({ className, tone = "light" }: AvisoCouvesProps) {
  const isDark = tone === "dark";

  return (
    <aside
      aria-label="Nota informativa sobre a Ilha das Couves"
      className={cn(
        "rounded-2xl border p-4 sm:p-5 flex items-start gap-3.5 text-left",
        isDark
          ? "bg-[#06242E]/70 border-white/15 text-white/85"
          : "bg-[#F4FAFC] border-[#0C6478]/20 text-[#2E4852]",
        className
      )}
    >
      <Icon
        name="bandeira"
        size={22}
        variant={isDark ? "vigia" : "solto"}
        accentColor={isDark ? "#F2A463" : "#C86428"}
        className={cn("mt-0.5", isDark ? "text-white" : "text-[#0B2530]")}
      />
      <div className="space-y-1 text-xs sm:text-sm leading-relaxed font-sans">
        <p className={cn("font-semibold", isDark ? "text-white" : "text-[#0B2530]")}>
          Nota informativa sobre a Ilha das Couves
        </p>
        {COUVES_DESEMBARQUE_ATIVO ? (
          <p>
            A RF Turismo é credenciada para desembarque na Ilha das Couves. O acesso está
            sujeito à autorização e ao rodízio vigente na data do passeio, com taxa de
            preservação de <strong>R$ 10 por pessoa</strong> paga à parte.
          </p>
        ) : (
          <p>
            A RF Turismo é credenciada para operar na Ilha das Couves, mas o desembarque está
            sujeito à autorização e ao rodízio da data (com regras de acesso em atualização a
            partir de 4 de janeiro) e taxa de preservação de <strong>R$ 10 por pessoa</strong>{" "}
            paga à parte. Por isso, nosso foco principal está nas piscinas naturais e nas demais
            paradas do roteiro — confirme a situação da sua data pelo WhatsApp.
          </p>
        )}
      </div>
    </aside>
  );
}
