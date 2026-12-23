import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Icon, type NauticalIconName } from "@/components/ui/nautical-icon";

export interface FeatureItem {
  id: string;
  icon: NauticalIconName;
  eyebrow: string;
  title: string;
  description: string;
}

export interface FeatureGridProps {
  features?: FeatureItem[];
  sectionTitle?: React.ReactNode;
  sectionSubtitle?: React.ReactNode;
  className?: string;
}

const defaultFeatures: FeatureItem[] = [
  {
    id: "triton",
    icon: "lancha",
    eyebrow: "Embarcação própria",
    title: "Triton 26 para até 11 pessoas",
    description:
      "Lancha regularizada para transporte de passageiros, com espaço confortável para famílias, casais ou grupos de amigos navegarem com tranquilidade.",
  },
  {
    id: "crew",
    icon: "bone-capitao",
    eyebrow: "Tripulação habilitada",
    title: "Marinheiros MAC e ESEP",
    description:
      "Condução por marinheiros habilitados MAC e ESEP, conhecedores das enseadas, marés e condições de navegação da região de Ubatuba.",
  },
  {
    id: "attendance",
    icon: "carta-nautica",
    eyebrow: "Atendimento direto",
    title: "Roteiro e fotos pelo WhatsApp",
    description:
      "Antes de confirmar sua data, você recebe o roteiro detalhado, fotos reais da lancha e todas as explicações sobre o passeio sem intermediários.",
  },
];

const FeatureGrid: React.FC<FeatureGridProps> = ({
  features = defaultFeatures,
  sectionTitle = "Estrutura a bordo e condução regularizada",
  sectionSubtitle = "Cada detalhe da lancha Triton 26 e da nossa equipe pensado para um dia tranquilo nas ilhas e piscinas naturais de Ubatuba.",
  className,
}) => {
  if (!features || features.length === 0) return null;

  const displayFeatures = features.slice(0, 3);

  return (
    <section
      className={cn("py-14 sm:py-20 text-[#0B2530]", className)}
      role="region"
      aria-label="Diferenciais da RF Turismo"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        {(sectionTitle || sectionSubtitle) && (
          <div className="text-left max-w-2xl mb-10 sm:mb-14">
            {sectionTitle && (
              <h2 className="font-heading font-light tracking-[-0.025em] text-3xl sm:text-4xl md:text-5xl text-[#0B2530]">
                {sectionTitle}
              </h2>
            )}
            {sectionSubtitle && (
              <p className="mt-4 text-base sm:text-lg font-sans text-[#4B6570] leading-relaxed">
                {sectionSubtitle}
              </p>
            )}
          </div>
        )}

        {/* Cards escuros (#0B2530) com Opção B — Anel Fino de Vigia */}
        <div
          className="flex overflow-x-auto gap-5 pb-6 -mx-6 px-6 scroll-smooth snap-x snap-mandatory scrollbar-hide md:grid md:grid-cols-3 md:gap-8 md:overflow-x-visible md:pb-0 md:mx-0 md:px-0"
          role="list"
        >
          {displayFeatures.map((feature) => (
            <Card
              key={feature.id}
              className="group flex flex-col h-full p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:border-[#F2A463]/45 bg-[#0B2530] text-white border border-white/10 rounded-3xl shadow-lg snap-center shrink-0 w-[85vw] sm:w-[58vw] md:w-auto"
              role="listitem"
            >
              <CardHeader className="p-0 pb-4">
                <div className="flex items-center gap-3.5 mb-4">
                  <Icon
                    name={feature.icon}
                    size={24}
                    variant="vigia"
                    accentColor="#F2A463"
                    className="text-white"
                  />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F2A463]">
                    {feature.eyebrow}
                  </span>
                </div>
                <CardTitle className="text-xl sm:text-2xl font-heading font-light tracking-[-0.02em] text-white leading-snug">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 flex-grow">
                <CardDescription className="text-sm sm:text-[15px] font-sans text-white/80 leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;
export { FeatureGrid };
