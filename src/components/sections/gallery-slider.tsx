"use client";

import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { Icon } from "@/components/ui/nautical-icon";
import { useState } from "react";

interface GalleryItem {
  id: number;
  imageUrl: string;
  title: string;
  location: string;
}

const galleryItems: GalleryItem[] = [
  { id: 1, imageUrl: "/images/galeria/ilhas/island-1.avif", title: "Lancha Privativa",   location: "Ubatuba, SP" },
  { id: 2, imageUrl: "/images/galeria/ilhas/island-2.avif", title: "Passeio em Família",  location: "Ubatuba, SP" },
  { id: 3, imageUrl: "/images/galeria/ilhas/island-3.avif", title: "Águas Cristalinas",   location: "Ubatuba, SP" },
  { id: 4, imageUrl: "/images/galeria/ilhas/island-4.avif", title: "Mergulho Livre",      location: "Ubatuba, SP" },
  { id: 5, imageUrl: "/images/galeria/ilhas/island-5.avif", title: "Ilhas e Enseadas",    location: "Ubatuba, SP" },
  { id: 6, imageUrl: "/images/galeria/ilhas/island-6.avif", title: "Piscinas Naturais",   location: "Ubatuba, SP" },
  { id: 7, imageUrl: "/images/galeria/ilhas/island-7.avif", title: "Pôr do Sol no Mar",   location: "Ubatuba, SP" },
  { id: 8, imageUrl: "/images/galeria/ilhas/island-8.avif", title: "Roteiro em Ubatuba",  location: "Ubatuba, SP" },
];

export function GallerySlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % galleryItems.length);

  return (
    <section
      aria-label="Galeria de paisagens de Ubatuba"
      className="relative w-full overflow-hidden pt-8 pb-20 md:pt-12 md:pb-28"
    >
      <div className="absolute inset-0">
        <img
          src="/images/galeria/002.avif"
          alt="Mar claro em Ubatuba"
          className="w-full h-full object-cover"
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[40%] z-10 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, #FFFFFF 0%, #FFFFFF 20%, rgba(255,255,255,0.8) 45%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[22%] z-10 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to top, #FFFFFF 0%, rgba(255,255,255,0.6) 45%, transparent 100%)",
        }}
      />

      <div className="relative z-20 w-full">
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-white/20 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-white/20 to-transparent z-10 pointer-events-none" />

        <InfiniteSlider duration={42} durationOnHover={150} gap={24} className="py-4">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="group relative w-[300px] md:w-[400px] aspect-[4/3] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 bg-transparent cursor-pointer"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06242E]/85 via-[#06242E]/20 to-transparent opacity-90" />
              <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end text-white">
                <span className="inline-flex items-center gap-1.5 text-[#F2A463] text-xs font-medium mb-1">
                  <Icon name="mapa-pin" size={14} variant="solto" accentColor="#F2A463" className="text-white" />
                  {item.location}
                </span>
                <h3 className="font-heading font-light tracking-[-0.025em] text-lg md:text-xl text-white">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </InfiniteSlider>
      </div>

      {/* Controles discretos com ícones náuticos próprios */}
      <div className="relative z-20 flex items-center justify-center gap-4 mt-8">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Foto anterior"
          className="w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#0B2530] border border-[#0C6478]/20 flex items-center justify-center shadow-sm transition-colors"
        >
          <Icon name="carrossel-esq" size={18} variant="solto" accentColor="#C86428" />
        </button>

        <div className="flex items-center gap-1.5">
          {galleryItems.map((it, idx) => (
            <span
              key={it.id}
              className={`h-1.5 rounded-full transition-all ${
                idx === activeIndex ? "w-6 bg-[#C86428]" : "w-1.5 bg-white/75"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Próxima foto"
          className="w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#0B2530] border border-[#0C6478]/20 flex items-center justify-center shadow-sm transition-colors"
        >
          <Icon name="carrossel-dir" size={18} variant="solto" accentColor="#C86428" />
        </button>
      </div>
    </section>
  );
}
