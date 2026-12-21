import Link from "next/link";
import { Anchor, ArrowLeft, MessageCircle } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0B2530] text-white flex items-center justify-center px-6 py-20 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#C86428]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#2FB8D9]/15 blur-3xl"
      />

      <div className="relative z-10 max-w-xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#F2A463]/35 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F2A463]">
          <Anchor className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Erro 404 · Rota não encontrada</span>
        </span>

        <h1 className="mt-6 font-heading text-4xl sm:text-5xl font-light tracking-[-0.025em] text-white">
          Parece que esta rota saiu do mapa.
        </h1>

        <p className="mt-4 font-sans text-base sm:text-lg leading-relaxed text-white/80">
          A página que você tentou acessar não existe ou foi movida. Volte para o início para
          conhecer nossa lancha Triton 26 e os roteiros pelas ilhas de Ubatuba.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#C86428] px-7 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#B0531C] w-full sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Voltar para o início</span>
          </Link>

          <a
            href="https://wa.me/5512996125606?text=Ol%C3%A1!%20Gostaria%20de%20consultar%20os%20passeios%20de%20lancha%20em%20Ubatuba."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/20 w-full sm:w-auto"
          >
            <MessageCircle className="h-4 w-4 text-[#F2A463]" aria-hidden="true" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>
      </div>
    </main>
  );
}
