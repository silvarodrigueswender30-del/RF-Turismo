"use client";

import React from "react";
import { Marquee } from "@/components/ui/marquee";
import { HERO_DATA } from "@/config/rf-facts.config";

export function LogoMarquee() {
  return (
    <div className="flex items-center w-full px-6 md:px-12 bg-transparent">
      <div className="flex-shrink-0 border-r border-white/20 pr-6 mr-6 hidden md:block">
        <p className="text-xs font-sans font-semibold tracking-[0.16em] text-white/70 uppercase whitespace-nowrap">
          Rota em Ubatuba
        </p>
      </div>
      <div className="flex-1 min-w-0">
        <Marquee className="[--gap:3rem]" fade={true} fadeAmount={10}>
          {HERO_DATA.marqueeDestinations.map((destino) => (
            <a
              key={destino}
              href="#roteiro"
              className="mx-8 text-lg sm:text-xl font-heading font-light tracking-[-0.025em] text-white/75 hover:text-white transition-colors"
            >
              {destino}
            </a>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
