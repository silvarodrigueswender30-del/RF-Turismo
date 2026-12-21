import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export const metadata: Metadata = {
  title: "Termos de Uso & Regras de Embarque | RF Turismo Ubatuba",
  description:
    "Condições gerais de reserva, política para crianças, taxa de embarque e segurança marítima nos passeios de lancha da RF Turismo em Ubatuba.",
  alternates: { canonical: "/termos-de-uso" },
};

export default function TermosDeUsoPage() {
  return (
    <div className="min-h-screen bg-white text-[#0B2530]">
      <header className="bg-[#0B2530] text-white px-6 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-[#F2A463] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Voltar para RF Turismo</span>
          </Link>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#7BE2F6]">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>RF Turismo · Itaguá, Ubatuba</span>
          </div>
          <h1 className="mt-4 font-heading text-3xl sm:text-5xl font-light tracking-[-0.025em]">
            Termos de Uso &amp; Regras de Embarque
          </h1>
          <p className="mt-3 text-base text-white/80 max-w-2xl">
            Orientações transparentes para você planejar seu passeio de lancha na Triton 26 com
            segurança e tranquilidade.
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12 md:py-16 space-y-8 font-sans text-[#4B6570] leading-relaxed">
        <section className="space-y-2.5">
          <h2 className="font-heading text-2xl font-medium text-[#0B2530]">
            1. Capacidade e embarcação
          </h2>
          <p>
            Os passeios são realizados a bordo da nossa lancha própria{" "}
            <strong className="text-[#0B2530]">Triton 26 (250 HP)</strong>, com capacidade para até{" "}
            <strong className="text-[#0B2530]">11 passageiros</strong>, sempre conduzida por
            marinheiro habilitado pela Marinha do Brasil.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-heading text-2xl font-medium text-[#0B2530]">
            2. Política para crianças e taxas
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong className="text-[#0B2530]">De 0 a 3 anos:</strong> geralmente cortesia.
            </li>
            <li>
              <strong className="text-[#0B2530]">De 4 a 6 anos:</strong> meia tarifa.
            </li>
            <li>
              <strong className="text-[#0B2530]">A partir de 7 anos:</strong> tarifa integral.
            </li>
          </ul>
          <p>
            Essas condições podem ser conversadas diretamente pelo WhatsApp dependendo da situação.
            A taxa de embarque (R$30,00) é informada no momento da confirmação.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-heading text-2xl font-medium text-[#0B2530]">
            3. Condições do mar e clima
          </h2>
          <p>
            Todos os roteiros estão sujeitos às condições climáticas e de navegação no litoral norte
            de São Paulo. Caso não haja segurança para navegar na data agendada, realizamos a
            remarcação sem custo adicional.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-heading text-2xl font-medium text-[#0B2530]">
            4. Desembarque na Ilha das Couves
          </h2>
          <p>
            A RF Turismo possui credenciamento oficial para desembarque na Ilha das Couves, sujeito
            às regras ambientais vigentes e à disponibilidade de vagas no Roteiro Norte Completo.
          </p>
        </section>
      </main>
    </div>
  );
}
