"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, Sparkles, X } from "lucide-react"

const WHATSAPP_NUMBER = "5512996125606"

const QUICK_OPTIONS = [
  {
    id: "privativo",
    label: "Privativo (até 11)",
    message:
      "Olá! Vim pelo site da RF Turismo e quero consultar a condição especial de reserva direta para o passeio privativo na lancha Triton 26 (até 11 lugares).",
  },
  {
    id: "couves",
    label: "Ilha das Couves",
    message:
      "Olá! Vim pelo site da RF Turismo e quero consultar a condição especial de reserva direta para o passeio com desembarque na Ilha das Couves.",
  },
  {
    id: "compartilhado",
    label: "Compartilhado",
    message:
      "Olá! Vim pelo site da RF Turismo e quero consultar vagas e valores diretos para o passeio compartilhado de lancha em Ubatuba.",
  },
] as const

export function FloatingWhatsappButton() {
  const [isVisible, setIsVisible] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const [selectedId, setSelectedId] = useState<(typeof QUICK_OPTIONS)[number]["id"]>("privativo")

  useEffect(() => {
    const showBtnTimer = setTimeout(() => setIsVisible(true), 1800)
    const openPopupTimer = setTimeout(() => {
      if (!dismissed) setIsOpen(true)
    }, 4200)

    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      if (scrollable > 0 && (window.scrollY / scrollable) * 100 >= 20) {
        setIsVisible(true)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      clearTimeout(showBtnTimer)
      clearTimeout(openPopupTimer)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [dismissed])

  if (!isVisible) return null

  const activeOption = QUICK_OPTIONS.find((opt) => opt.id === selectedId) || QUICK_OPTIONS[0]
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(activeOption.message)}`

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-[100] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
            role="dialog"
            aria-label="Atendimento direto no WhatsApp"
            className="relative mb-3.5 w-[295px] sm:w-[330px] overflow-hidden rounded-2xl border border-[#D4EBF1] bg-white shadow-[0_24px_60px_rgba(6,36,46,0.32)] origin-bottom-right"
          >
            {/* Cabeçalho náutico escuro */}
            <div className="bg-[#0B2530] px-4 py-3.5 text-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#25D366]" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-white leading-none">
                    RF Turismo · Reserva Direta
                  </p>
                  <p className="mt-1 text-[11px] text-[#F2A463] leading-none">
                    Resposta rápida pelo WhatsApp
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false)
                  setDismissed(true)
                }}
                aria-label="Fechar janela do WhatsApp"
                className="cursor-pointer rounded-lg p-1 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X size={15} strokeWidth={2.4} />
              </button>
            </div>

            {/* Corpo persuasivo + seletor interativo */}
            <div className="p-4 text-[#0B2530]">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3EA] border border-[#F2A463]/40 px-2.5 py-1 text-[11px] font-semibold text-[#B0531C]">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                <span>Condição especial direto com a equipe</span>
              </div>

              <p className="mt-2.5 font-heading text-[15px] font-semibold leading-snug text-[#0B2530]">
                Garanta a melhor tarifa sem taxas de intermediários!
              </p>
              <p className="mt-1 font-sans text-xs leading-relaxed text-[#4B6570]">
                Fale direto com o dono da lancha Triton 26 e consulte valores promocionais para o
                seu grupo ou família. Escolha seu roteiro:
              </p>

              {/* Seletor rápido interativo */}
              <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Escolha o tipo de passeio">
                {QUICK_OPTIONS.map((opt) => {
                  const active = opt.id === selectedId
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedId(opt.id)}
                      className={`cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-semibold transition-all ${
                        active
                          ? "bg-[#0B2530] text-white shadow-sm"
                          : "bg-[#F2FAFC] text-[#0B2530] border border-[#D4EBF1] hover:border-[#C86428]/50"
                      }`}
                    >
                      {opt.label}
                    </button>
                  )
                })}
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#C86428] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md shadow-[#C86428]/25 transition-colors hover:bg-[#B0531C]"
              >
                <span>Garantir condição no WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botão flutuante circular verde WhatsApp com pulso + toggle interativo */}
      <motion.button
        type="button"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, type: "spring", bounce: 0.35 }}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Minimizar atendimento WhatsApp" : "Abrir atendimento direto no WhatsApp"}
        className="group relative flex h-14 w-14 sm:h-16 sm:w-16 cursor-pointer items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl ring-4 ring-[#25D366]/20 transition-all duration-300 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25"
        />
        {!isOpen && (
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 z-20 flex h-5 w-5 items-center justify-center rounded-full bg-[#C86428] text-[10px] font-bold text-white shadow-md ring-2 ring-white"
          >
            1
          </span>
        )}
        <svg viewBox="0 0 24 24" className="relative z-10 h-8 w-8 fill-current transition-transform duration-300 group-hover:rotate-6" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </svg>
      </motion.button>
    </div>
  )
}
