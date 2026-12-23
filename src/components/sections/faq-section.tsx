"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@/components/ui/nautical-icon";
import {
  FAQ_ITEMS,
  buildWhatsAppHref,
  trackWhatsAppClick,
} from "@/config/rf-facts.config";

function FaqItem({
  question,
  answer,
  isOpen,
  onToggle,
  index,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <div className="border-b border-[#DDE3EC]">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-6 md:py-7 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C86428] focus-visible:ring-offset-2 rounded-sm min-h-[48px]"
        aria-expanded={isOpen}
      >
        <span className="font-mono text-xs text-[#C86428] tracking-widest mr-2 md:mr-4 shrink-0">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="flex-1 font-heading font-medium text-base md:text-lg leading-snug text-[#0B2530] group-hover:text-[#0C6478] transition-colors duration-200">
          {question}
        </span>
        <span className="shrink-0 w-9 h-9 flex items-center justify-center rounded-full border border-[#DDE3EC] text-[#0B2530] group-hover:border-[#C86428] transition-colors duration-200">
          <Icon
            name={isOpen ? "fechar" : "seta-direita"}
            size={16}
            variant="solto"
            accentColor="#C86428"
            className={isOpen ? "" : "rotate-90"}
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <p className="font-sans text-[#4B6570] leading-relaxed pb-6 md:pb-7 pl-8 md:pl-10 text-sm md:text-base">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqWaHref = buildWhatsAppHref(
    "Olá! Tenho uma dúvida sobre o passeio de lancha em Ubatuba.",
    "faq"
  );

  return (
    <section
      id="faq"
      aria-labelledby="titulo-faq"
      className="w-full bg-white pt-10 pb-20 md:pt-16 md:pb-28 scroll-mt-24"
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex flex-col items-center text-center mb-12 md:mb-16">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C86428] mb-3">
            <Icon name="bussola" size={18} variant="solto" accentColor="#C86428" className="text-[#0B2530]" />
            <span>Dúvidas Comuns</span>
          </p>
          <h2
            id="titulo-faq"
            className="font-heading font-light text-3xl sm:text-4xl md:text-5xl leading-[1.1] tracking-tight text-[#0B2530] max-w-2xl"
          >
            Perguntas frequentes antes de embarcar
          </h2>
          <p className="font-sans font-light text-base md:text-lg leading-relaxed text-[#4B6570] mt-4 max-w-xl">
            Respostas diretas sobre roteiro, valores, regularidade e reserva.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="border-t border-[#DDE3EC]">
            {FAQ_ITEMS.map((faq, index) => (
              <FaqItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex((prev) => (prev === index ? null : index))}
                index={index}
              />
            ))}
          </div>

          <div className="flex flex-col items-center gap-5 mt-12 md:mt-14">
            <p className="font-sans text-[#4B6570] text-sm md:text-base text-center">
              Ainda tem dúvidas? Fale direto com a nossa equipe no WhatsApp.
            </p>
            <a
              href={faqWaHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cta-origin="faq"
              onClick={() => trackWhatsAppClick("faq")}
              className="inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-[#C86428] hover:bg-[#B0531C] px-7 text-sm sm:text-base font-semibold text-white shadow-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C86428] focus-visible:ring-offset-2"
            >
              <Icon name="contato-whatsapp" size={19} variant="solto" accentColor="#F7D7BA" />
              <span>Tirar dúvidas no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
