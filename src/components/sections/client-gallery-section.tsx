"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";

// Fotos reais de clientes da própria RF Turismo (confirmadas e autorizadas pelo titular)
const baseImages = [
  { src: "/images/galeria/clientes/cliente-1.avif", alt: "Família aproveitando o passeio de lancha da RF Turismo em Ubatuba" },
  { src: "/images/galeria/clientes/cliente-2.avif", alt: "Casal durante o roteiro de lancha em Ubatuba" },
  { src: "/images/galeria/clientes/cliente-3.avif", alt: "Banho e mergulho livre nas águas claras de Ubatuba" },
  { src: "/images/galeria/clientes/cliente-4.avif", alt: "Grupo de amigos a bordo da lancha da RF Turismo" },
  { src: "/images/galeria/clientes/cliente-5.avif", alt: "Parada na areia durante o passeio pelas ilhas de Ubatuba" },
  { src: "/images/galeria/clientes/cliente-6.avif", alt: "Passageiros explorando as enseadas de Ubatuba" },
  { src: "/images/galeria/clientes/cliente-7.avif", alt: "Vista do mar durante o passeio de lancha" },
  { src: "/images/galeria/clientes/cliente-8.avif", alt: "Dia de descanso no mar de Ubatuba com a RF Turismo" },
  { src: "/images/galeria/clientes/cliente-9.avif", alt: "Final de tarde no mar de Ubatuba" },
];

const clientImages = [...baseImages, ...baseImages, ...baseImages];

export function ClientGallerySection() {
  const css = `
  .rf-gallery-swiper { width: 100%; padding-bottom: 56px; padding-top: 12px; }
  .rf-gallery-swiper .swiper-slide {
    background-position: center; background-size: cover;
    width: clamp(220px, 26vw, 320px); height: clamp(290px, 34vw, 420px);
    border-radius: 20px; overflow: hidden;
  }
  .rf-gallery-swiper .swiper-slide img { display: block; width: 100%; height: 100%; object-fit: cover; }
  .rf-gallery-swiper .swiper-pagination {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
  .rf-gallery-swiper .swiper-pagination-bullet {
    display: none;
    background-color: rgba(12, 100, 120, 0.22); opacity: 1;
    width: 8px; height: 8px; border-radius: 999px; transition: all 0.3s ease; margin: 0 !important;
  }
  /* Mobile: exibe exatamente 3 pontinhos (anterior + ativo + próximo) */
  .rf-gallery-swiper .swiper-pagination-bullet-active,
  .rf-gallery-swiper .swiper-pagination-bullet:has(+ .swiper-pagination-bullet-active),
  .rf-gallery-swiper .swiper-pagination-bullet-active + .swiper-pagination-bullet,
  .rf-gallery-swiper .swiper-pagination-bullet-active:first-child + .swiper-pagination-bullet + .swiper-pagination-bullet,
  .rf-gallery-swiper .swiper-pagination-bullet:has(+ .swiper-pagination-bullet + .swiper-pagination-bullet-active:last-child) {
    display: inline-block;
  }
  /* Desktop: exibe exatamente 4 pontinhos */
  @media (min-width: 768px) {
    .rf-gallery-swiper .swiper-pagination-bullet-active + .swiper-pagination-bullet + .swiper-pagination-bullet,
    .rf-gallery-swiper .swiper-pagination-bullet:has(+ .swiper-pagination-bullet + .swiper-pagination-bullet-active:nth-last-child(2)),
    .rf-gallery-swiper .swiper-pagination-bullet:has(+ .swiper-pagination-bullet + .swiper-pagination-bullet + .swiper-pagination-bullet-active:last-child) {
      display: inline-block;
    }
  }
  .rf-gallery-swiper .swiper-pagination-bullet-active { background-color: #C86428; width: 28px; border-radius: 999px; }
  `;

  return (
    <section
      aria-labelledby="titulo-galeria"
      className="w-full pt-12 pb-10 md:pt-16 md:pb-14 overflow-hidden relative"
    >
      <style>{css}</style>

      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 mb-8 md:mb-12 relative z-10 text-center">
        <h2
          id="titulo-galeria"
          className="font-heading font-light tracking-[-0.025em] text-3xl sm:text-4xl md:text-5xl text-[#0B2530] leading-[1.1] mb-4"
        >
          Momentos no mar com a RF Turismo
        </h2>
        <p className="font-sans text-base md:text-lg text-[#4B6570] max-w-2xl mx-auto">
          Registros reais de famílias, casais e grupos que embarcaram com nossa equipe pelas ilhas de Ubatuba.
        </p>
      </div>

      <Swiper
        className="rf-gallery-swiper"
        modules={[EffectCoverflow, Autoplay, Pagination]}
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        loop={true}
        loopAdditionalSlides={9}
        slidesPerView="auto"
        spaceBetween={20}
        coverflowEffect={{
          rotate: 12,
          stretch: 0,
          depth: 120,
          modifier: 1,
          slideShadows: false,
        }}
        autoplay={{ delay: 3200, disableOnInteraction: false, pauseOnMouseEnter: true }}
        pagination={{ clickable: true }}
      >
        {clientImages.map((img, i) => (
          <SwiperSlide key={i}>
            <img src={img.src} alt={img.alt} loading="lazy" />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
