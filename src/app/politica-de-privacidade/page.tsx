import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Política de Privacidade | RF Turismo Ubatuba",
  description:
    "Saiba como a RF Turismo Ubatuba trata dados de navegação, cookies e informações enviadas em consultas de passeios de lancha, em conformidade com a LGPD.",
  alternates: { canonical: "/politica-de-privacidade" },
};

export default function PoliticaPrivacidadePage() {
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
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>LGPD · Lei nº 13.709/2018</span>
          </div>
          <h1 className="mt-4 font-heading text-3xl sm:text-5xl font-light tracking-[-0.025em]">
            Política de Privacidade
          </h1>
          <p className="mt-3 text-base text-white/80 max-w-2xl">
            Transparência no tratamento de dados de navegação, cookies e informações compartilhadas
            no atendimento de reservas de passeios náuticos em Ubatuba.
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12 md:py-16 space-y-8 font-sans text-[#4B6570] leading-relaxed">
        <section className="space-y-2.5">
          <h2 className="font-heading text-2xl font-medium text-[#0B2530]">
            1. Quais dados coletamos
          </h2>
          <p>
            Este site tem finalidade informativa e direciona o atendimento para o WhatsApp oficial da{" "}
            <strong className="text-[#0B2530]">RF Turismo Ubatuba</strong> ((12) 99612-5606). Não
            solicitamos nem armazenamos dados de cartão de crédito ou senhas nesta página. Os dados
            informados voluntariamente no WhatsApp (como nome, data desejada e número de
            passageiros) são usados exclusivamente para organizar e confirmar o seu passeio de
            lancha.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-heading text-2xl font-medium text-[#0B2530]">
            2. Uso de cookies e preferências
          </h2>
          <p>
            Utilizamos cookies essenciais para registrar sua escolha no aviso de privacidade e
            garantir o carregamento correto da página, além de métricas agregadas de desempenho para
            melhorar a experiência em celulares e computadores. Você pode escolher entre aceitar
            todos os cookies ou manter apenas os essenciais.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-heading text-2xl font-medium text-[#0B2530]">
            3. Compartilhamento e segurança
          </h2>
          <p>
            A RF Turismo não vende nem compartilha seus dados pessoais com terceiros para fins
            comerciais. As informações necessárias para lista de embarque e segurança marítima são
            tratadas estritamente conforme exigências da navegação turística local.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-heading text-2xl font-medium text-[#0B2530]">
            4. Seus direitos e canal de contato
          </h2>
          <p>
            Em conformidade com a LGPD, você pode solicitar confirmação, correção ou exclusão de
            dados pessoais a qualquer momento pelo WhatsApp{" "}
            <strong className="text-[#0B2530]">(12) 99612-5606</strong> ou presencialmente no ponto
            de embarque em{" "}
            <strong className="text-[#0B2530]">
              Av. Leovigildo Dias Vieira, 810 — Itaguá, Ubatuba/SP, CEP 11688-600
            </strong>
            .
          </p>
        </section>
      </main>
    </div>
  );
}
