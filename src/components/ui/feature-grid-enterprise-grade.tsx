import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ShieldCheck, Compass, Sparkles } from 'lucide-react';

type IconType = React.ElementType | React.FunctionComponent<React.SVGProps<SVGSVGElement>>;

export interface FeatureItem {
  id: string;
  icon: IconType;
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
    id: "comfort",
    icon: Sparkles,
    eyebrow: "Estrutura a bordo",
    title: "Conforto & Lazer Completo",
    description:
      "Nossa lancha Triton 26 é equipada com som bluetooth de alta definição, churrasqueira a bordo sob consulta, ducha de água doce, cooler térmico espaçoso e cabine para descanso confortável.",
  },
  {
    id: "crew",
    icon: Compass,
    eyebrow: "Tripulação local",
    title: "Marinheiro Experiente",
    description:
      "Profissional habilitado pela Marinha do Brasil, conhecedor de cada segredo, praia isolada e enseada tranquila do litoral norte de Ubatuba.",
  },
  {
    id: "security",
    icon: ShieldCheck,
    eyebrow: "Navegação segura",
    title: "Segurança em 1º Lugar",
    description:
      "Embarcação própria inspecionada regularmente, equipada com todos os itens de salvatagem homologados e monitoramento constante para sua total tranquilidade.",
  },
];

const FeatureGrid: React.FC<FeatureGridProps> = ({
  features = defaultFeatures,
  sectionTitle = "A melhor estrutura do Litoral Norte",
  sectionSubtitle = "Nossa lancha Triton 26 e tripulação estão preparadas para oferecer uma experiência inesquecível e segura em Ubatuba.",
  className,
}) => {
  if (!features || features.length === 0) {
    return null;
  }

  const displayFeatures = features.slice(0, 3);

  return (
    <section
      className={cn("py-16 sm:py-24 text-[#0B2530]", className)}
      role="region"
      aria-label={sectionTitle ? `Diferenciais: ${sectionTitle}` : "Diferenciais do Serviço"}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        {(sectionTitle || sectionSubtitle) && (
          <div className="text-left md:text-right max-w-3xl md:ml-auto mb-12 sm:mb-16">
            {sectionTitle && (
              <h2 className="font-heading font-light tracking-[-0.025em] text-3xl sm:text-4xl md:text-5xl text-[#0B2530] drop-shadow-sm">
                {sectionTitle}
              </h2>
            )}
            {sectionSubtitle && (
              <p className="mt-4 text-base sm:text-lg font-sans text-[#4B6570]">
                {sectionSubtitle}
              </p>
            )}
          </div>
        )}

        {/* Cards escuros (#0B2530) com acento cobre náutico (#C86428 / #F2A463) */}
        <div
          className="flex overflow-x-auto gap-5 pb-6 -mx-6 px-6 scroll-smooth snap-x snap-mandatory scrollbar-hide md:grid md:grid-cols-3 md:gap-8 md:overflow-x-visible md:pb-0 md:mx-0 md:px-0"
          role="list"
        >
          {displayFeatures.map((feature) => (
            <Card
              key={feature.id}
              className="group flex flex-col h-full p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:border-[#C86428]/55 focus-within:ring-2 focus-within:ring-[#C86428] focus-within:ring-offset-2 bg-[#0B2530] text-white border border-white/10 rounded-3xl shadow-lg snap-center shrink-0 w-[85vw] sm:w-[58vw] md:w-auto"
              role="listitem"
            >
              <CardHeader className="p-0 pb-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-[#C86428]/20 border border-[#F2A463]/30 text-[#F2A463] group-hover:scale-105 transition-transform duration-300">
                    <feature.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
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
