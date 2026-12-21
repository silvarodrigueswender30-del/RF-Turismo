"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";

const STORAGE_KEY = "cookie_consent_rf_turismo_v1";

export function CookieConsentBanner() {
  const [mounted, setMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const consent = localStorage.getItem(STORAGE_KEY);
      if (!consent) {
        const timer = setTimeout(() => {
          setIsVisible(true);
        }, 1600);
        return () => clearTimeout(timer);
      }
    } catch {
      // Ignora erro de localStorage em ambientes restritos
    }
  }, []);

  const handleAcceptAll = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {}
    setIsVisible(false);
  };

  const handleAcceptEssential = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "essential_only");
    } catch {}
    setIsVisible(false);
  };

  if (!mounted || !isVisible) return null;

  return (
    <aside
      aria-label="Aviso de Privacidade e Cookies"
      role="region"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-md z-[90]"
    >
      <div className="rounded-2xl border border-[#F2A463]/35 bg-[#0B2530]/95 p-5 text-white shadow-[0_20px_50px_rgba(6,36,46,0.5)] backdrop-blur-md">
        <div className="mb-2.5 flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#F2A463]/35 bg-[#C86428]/25 text-[#F2A463]">
              <Cookie className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold tracking-wide text-white">
              Privacidade &amp; Cookies
            </span>
          </div>
          <button
            type="button"
            onClick={handleAcceptEssential}
            aria-label="Fechar aviso de cookies"
            className="cursor-pointer rounded-lg p-1 text-white/60 transition-colors hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mb-4 text-xs leading-relaxed text-white/85 font-sans">
          Utilizamos cookies para assegurar o funcionamento do site, melhorar sua navegação e
          oferecer atendimento direto e seguro na RF Turismo Ubatuba, em conformidade com a LGPD.
        </p>

        <div className="flex flex-col items-stretch justify-between gap-2.5 pt-1 sm:flex-row sm:items-center">
          <Link
            href="/politica-de-privacidade"
            className="py-1 text-center text-[11px] font-medium text-[#F2A463] underline-offset-2 hover:underline sm:text-left"
          >
            Ler Política de Privacidade
          </Link>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={handleAcceptEssential}
              className="flex-1 cursor-pointer rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-medium text-white/90 transition-colors hover:bg-white/20 sm:flex-none"
            >
              Apenas Essenciais
            </button>
            <button
              type="button"
              onClick={handleAcceptAll}
              className="flex-1 cursor-pointer rounded-full bg-[#C86428] px-4 py-2 text-xs font-semibold text-white shadow-md transition-all hover:bg-[#B0531C] sm:flex-none"
            >
              Aceitar Todos
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
