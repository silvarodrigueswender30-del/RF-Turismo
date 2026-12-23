'use client';

import Link from 'next/link';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Marquee } from '@/components/ui/marquee';
import { LogoMarquee } from '@/components/sections/logo-marquee';
import { Icon } from '@/components/ui/nautical-icon';
import {
  HERO_DATA,
  buildWhatsAppHref,
  trackWhatsAppClick,
} from '@/config/rf-facts.config';

const heroDesktopSlides = [
  {
    src: '/images/triton/hero-desktop-1.webp',
    alt: 'Lancha Triton 26 da RF Turismo navegando em águas cristalinas de Ubatuba',
    position: 'object-center',
  },
  {
    src: '/images/triton/hero-desktop-2.webp',
    alt: 'Vista lateral da lancha Triton 26 para até 11 pessoas em Ubatuba',
    position: 'object-center',
  },
  {
    src: '/images/triton/hero-desktop-3.webp',
    alt: 'Cockpit espaçoso com piso teka da lancha Triton 26 em Ubatuba',
    position: 'object-center',
  },
];

const heroMobileSlides = [
  {
    src: '/images/triton/hero-mobile-1.webp',
    alt: 'Vista aérea da lancha Triton 26 navegando no mar de Ubatuba',
  },
  {
    src: '/images/triton/hero-mobile-2.webp',
    alt: 'Lancha Triton 26 regularizada em Ubatuba com capacidade para até 11 pessoas',
  },
  {
    src: '/images/triton/hero-mobile-3.webp',
    alt: 'Detalhes internos da lancha Triton 26 da RF Turismo em Ubatuba',
  },
];

const carouselCards = [
  { title: 'Passeio de Lancha', imageUrl: '/images/hero-carousel/slide-1.avif', alt: 'Lancha navegando em águas cristalinas em Ubatuba' },
  { title: 'Litoral Norte SP',  imageUrl: '/images/hero-carousel/slide-2.avif', alt: 'Enseada de águas claras em Ubatuba' },
  { title: 'Ilha dos Porcos',   imageUrl: '/images/hero-carousel/slide-3.avif', alt: 'Praia cercada pela Mata Atlântica em Ubatuba' },
  { title: 'Pôr do Sol no Mar', imageUrl: '/images/hero-carousel/slide-4.avif', alt: 'Final de tarde navegando em Ubatuba' },
  { title: 'Passeio Família',   imageUrl: '/images/hero-carousel/slide-5.avif', alt: 'Passeio de lancha para famílias e grupos em Ubatuba' },
];

const menuItems = [
  { name: 'Regularidade', href: '#regularidade' },
  { name: 'Nossa Lancha', href: '#frota' },
  { name: 'Roteiro', href: '#roteiro' },
  { name: 'Valores', href: '#valores' },
  { name: 'FAQ', href: '#faq' },
];

export function HeroSection() {
  const [menuState, setMenuState] = useState(false);

  const headerWaHref = buildWhatsAppHref(
    'Olá! Gostaria de consultar datas e valores do passeio de lancha na Triton 26 em Ubatuba.',
    'header'
  );
  const heroWaHref = buildWhatsAppHref(
    'Olá! Gostaria de receber o roteiro completo, fotos da lancha e disponibilidade para o passeio em Ubatuba.',
    'hero'
  );

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-50">
        <nav
          data-state={menuState ? 'active' : undefined}
          aria-label="Navegação principal"
          className="group w-full border-b border-white/15 bg-[#06242E]/35 backdrop-blur-md"
        >
          <div className="m-auto max-w-7xl px-6">
            <div className="flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">
              <div className="flex w-full justify-between lg:w-auto">
                <Link
                  href="/"
                  aria-label="RF Turismo — Início"
                  className="flex items-center space-x-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A463] rounded-md"
                >
                  <Logo />
                </Link>

                <button
                  type="button"
                  onClick={() => setMenuState(!menuState)}
                  aria-label={menuState ? 'Fechar menu' : 'Abrir menu'}
                  aria-expanded={menuState}
                  className="relative z-20 -mr-2 inline-flex h-11 w-11 items-center justify-center cursor-pointer text-white lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A463] rounded-full"
                >
                  {menuState ? (
                    <Icon name="fechar" size={24} variant="solto" accentColor="#F2A463" />
                  ) : (
                    <Icon name="menu" size={24} variant="solto" accentColor="#F2A463" />
                  )}
                </button>
              </div>

              <div className="bg-[#06242E]/95 group-data-[state=active]:block lg:group-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-6 rounded-3xl border border-white/15 p-6 shadow-2xl md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none">
                <div className="lg:pr-4">
                  <ul className="space-y-4 text-base lg:flex lg:gap-8 lg:space-y-0 lg:text-sm">
                    {menuItems.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMenuState(false)}
                          className="text-white/85 hover:text-white inline-flex min-h-[44px] lg:min-h-0 items-center duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A463] rounded"
                        >
                          <span>{item.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit lg:border-l lg:border-white/20 lg:pl-6">
                  <Button
                    asChild
                    size="sm"
                    className="bg-[#C86428] text-white hover:bg-[#B0531C] border-none font-medium h-11 px-6 rounded-full shadow-md shadow-[#C86428]/25 transition-colors"
                  >
                    <a
                      href={headerWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cta-origin="header"
                      onClick={() => trackWhatsAppClick('header')}
                    >
                      <span>Falar no WhatsApp</span>
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>

      <div className="hero-wrapper">
        <section className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#06242E]">
          {/* Fundo Desktop: 3 imagens da Triton 26 */}
          <div className="hidden md:block absolute inset-0 z-0" aria-hidden="true">
            {heroDesktopSlides.map((slide, idx) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={idx === 0 ? slide.alt : ''}
                fetchPriority={idx === 0 ? 'high' : 'low'}
                style={{ animationDelay: `${idx * 6}s` }}
                className={cn(
                  'rf-hero-slide absolute inset-0 w-full h-full object-cover',
                  slide.position
                )}
              />
            ))}
          </div>

          {/* Fundo Mobile: 3 imagens verticais dedicadas */}
          <div className="block md:hidden absolute inset-0 z-0" aria-hidden="true">
            {heroMobileSlides.map((slide, idx) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={idx === 0 ? slide.alt : ''}
                fetchPriority={idx === 0 ? 'high' : 'low'}
                style={{ animationDelay: `${idx * 6}s` }}
                className="rf-hero-slide absolute inset-0 w-full h-full object-cover object-center"
              />
            ))}
          </div>

          {/* Scrim localizado apenas atrás do texto (topo e base no mobile; esquerda no desktop) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-0 md:hidden bg-[linear-gradient(to_bottom,rgba(6,36,46,0.82)_0%,rgba(6,36,46,0.58)_32%,rgba(6,36,46,0.06)_48%,rgba(6,36,46,0.06)_68%,rgba(6,36,46,0.84)_86%,rgba(6,36,46,0.94)_100%)]"
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(6,36,46,0.86)_0%,rgba(6,36,46,0.56)_46%,rgba(6,36,46,0.08)_74%),linear-gradient(to_top,rgba(6,36,46,0.78)_0%,rgba(6,36,46,0.36)_18%,rgba(6,36,46,0)_42%)]"
          />

          {/* Conteúdo principal da Hero: texto à esquerda + carrossel de cards à direita no desktop */}
          <div className="relative z-10 flex-1 flex flex-col justify-between lg:flex-row lg:items-center w-full max-w-7xl mx-auto px-6 md:px-12 pt-24 pb-6 lg:pt-28 lg:pb-12">
            <div className="flex flex-1 flex-col justify-between lg:flex-row lg:items-end lg:justify-between lg:gap-12 w-full">
              <div className="flex flex-1 flex-col justify-between lg:flex-none w-full max-w-xl lg:w-1/2 text-left text-white">
                {/* Bloco Superior: eyebrow + H1 + subtítulo */}
                <div>
                  <p className="inline-flex items-center gap-2 rounded-full border border-[#F2A463]/35 bg-[#06242E]/70 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#F7D7BA] backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F2A463]" aria-hidden="true" />
                    <span>{HERO_DATA.eyebrow}</span>
                  </p>

                  <h1 className="mt-4 font-heading text-balance text-3xl sm:text-4xl font-light tracking-[-0.025em] leading-[1.08] md:text-5xl xl:text-[3.4rem] drop-shadow-lg">
                    {HERO_DATA.h1}
                  </h1>

                  <p className="mt-4 sm:mt-5 text-[15px] sm:text-lg leading-relaxed text-white/92 drop-shadow-md max-w-lg">
                    {HERO_DATA.subtitle}
                  </p>
                </div>

                {/* Bloco Inferior: 2 botões (Reservar pelo WhatsApp + Ver roteiro) */}
                <div className="mt-auto pt-36 sm:pt-44 lg:pt-0 lg:mt-8">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                    <a
                      href={heroWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cta-origin="hero"
                      onClick={() => trackWhatsAppClick('hero')}
                      className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#C86428] hover:bg-[#B0531C] px-7 text-sm sm:text-base font-semibold text-white shadow-xl shadow-[#06242E]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A463] focus-visible:ring-offset-2 focus-visible:ring-offset-[#06242E]"
                    >
                      <Icon name="contato-whatsapp" size={20} variant="solto" accentColor="#F7D7BA" />
                      <span>{HERO_DATA.ctaPrimary}</span>
                    </a>

                    <a
                      href="#roteiro"
                      className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full border border-white/35 bg-[#06242E]/45 hover:bg-[#06242E]/70 backdrop-blur-md px-7 text-sm sm:text-base font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A463]"
                    >
                      <Icon name="carta-nautica" size={20} variant="solto" accentColor="#F2A463" />
                      <span>{HERO_DATA.ctaSecondary}</span>
                    </a>
                  </div>

                  <p className="mt-4 text-xs sm:text-sm text-white/85 font-sans tracking-wide">
                    {HERO_DATA.footerLine}
                  </p>
                </div>
              </div>

              {/* Carrossel de Cards à Direita (Desktop — sem sobrepor o texto) */}
              <div className="hidden lg:flex lg:w-1/2 justify-end overflow-hidden">
                <div className="w-full overflow-hidden">
                  <Marquee className="[--duration:42s] [--gap:1.25rem]" fade={true} fadeAmount={12}>
                    {carouselCards.map((card, idx) => (
                      <HeroMarqueeCard key={idx} card={card} />
                    ))}
                  </Marquee>
                </div>
              </div>
            </div>
          </div>

          {/* Faixa de Destinos integrada ao mesmo fundo contínuo da Hero */}
          <div className="relative z-10 w-full border-t border-white/10 bg-[#06242E]/35 py-5 md:py-6 backdrop-blur-[2px]">
            <LogoMarquee />
          </div>
        </section>
      </div>
    </>
  );
}

const HeroMarqueeCard = ({ card }: { card: { title: string; imageUrl: string; alt: string } }) => (
  <div className="relative w-52 h-68 xl:w-60 xl:h-76 rounded-2xl overflow-hidden shadow-2xl flex-shrink-0 border border-white/15 group">
    <img
      src={card.imageUrl}
      alt={card.alt}
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      loading="eager"
    />
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-gradient-to-t from-[#06242E]/85 via-transparent to-transparent"
    />
    <div className="absolute bottom-4 left-4 right-4">
      <p className="font-heading text-base font-light text-white tracking-wide drop-shadow">
        {card.title}
      </p>
    </div>
  </div>
);

const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <img
        src="/images/logo-rf-sv1.svg"
        alt="RF Turismo Logo"
        className="h-9 sm:h-10 w-auto object-contain"
      />
      <span className="font-heading text-lg sm:text-xl font-light tracking-[-0.025em] text-white">
        RF Turismo
      </span>
    </div>
  );
};
