import React from "react";
import { cn } from "@/lib/utils";

export type NauticalIconName =
  | "ancora"
  | "leme"
  | "boia"
  | "colete"
  | "rosa-dos-ventos"
  | "bussola"
  | "no-marinheiro"
  | "bandeira"
  | "farol"
  | "onda"
  | "concha"
  | "estrela-do-mar"
  | "peixe"
  | "mascara-mergulho"
  | "ilha-palmeira"
  | "guarda-sol"
  | "lancha"
  | "helice"
  | "motor-popa"
  | "bone-capitao"
  | "carta-nautica"
  | "selo-credenciamento"
  | "certificado-alvara"
  | "escudo-ancora"
  | "mapa-pin"
  | "relogio-mare"
  | "cooler-gelo"
  | "churrasqueira"
  | "mesa-almoco"
  | "camera"
  | "grupo"
  | "calendario"
  | "contato-whatsapp"
  | "seta-direita"
  | "check"
  | "carrossel-esq"
  | "carrossel-dir"
  | "menu"
  | "fechar";

export interface NauticalIconProps {
  name: NauticalIconName;
  size?: number;
  /**
   * "solto" = Opção A (fundo claro / botões / inline)
   * "vigia" = Opção B (anel fino de vigia/escotilha — fundos escuros #0B2530)
   */
  variant?: "solto" | "vigia";
  title?: string;
  className?: string;
  accentColor?: string;
}

export function Icon({
  name,
  size = 24,
  variant = "solto",
  title,
  className,
  accentColor,
}: NauticalIconProps) {
  const isSemantic = Boolean(title);
  const style = accentColor
    ? ({ "--icon-accent": accentColor } as React.CSSProperties)
    : undefined;

  const svgEl = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden={isSemantic ? undefined : true}
      role={isSemantic ? "img" : undefined}
      focusable="false"
      style={style}
      className={cn("shrink-0", variant === "solto" && className)}
    >
      {title ? <title>{title}</title> : null}
      <use href={`#rf-${name}`} />
    </svg>
  );

  if (variant === "vigia") {
    const outerSize = Math.max(size + 20, 44);
    return (
      <span
        style={{ width: outerSize, height: outerSize, ...style }}
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center rounded-full border border-current/35",
          className
        )}
        aria-hidden={isSemantic ? undefined : true}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[3px] rounded-full border border-current/18"
        />
        {svgEl}
      </span>
    );
  }

  return svgEl;
}
