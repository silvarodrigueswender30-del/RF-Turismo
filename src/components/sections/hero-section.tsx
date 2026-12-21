'use client'
import { Button } from '@/components/ui/button'
import { MessageCircle, Menu, SendHorizonal, X } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Marquee } from '@/components/ui/marquee'
import { LogoMarquee } from '@/components/sections/logo-marquee'

const heroDesktopSlides = [
    {
        src: "/images/triton/hero-desktop-1.webp",
        alt: "Lancha Triton 26 da RF Turismo navegando em águas cristalinas de Ubatuba",
        position: "object-center",
    },
    {
        src: "/images/triton/hero-desktop-2.webp",
        alt: "Vista lateral da lancha Triton 26 para até 11 pessoas em Ubatuba",
        position: "object-center",
    },
    {
        src: "/images/triton/hero-desktop-3.webp",
        alt: "Cockpit espaçoso com piso teka e motor Mercury 250 HP da lancha Triton 26",
        position: "object-center",
    },
]

const heroMobileSlides = [
    {
        src: "/images/triton/hero-mobile-1.webp",
        alt: "Vista aérea da lancha Triton 26 navegando no mar de Ubatuba",
    },
    {
        src: "/images/triton/hero-mobile-2.webp",
        alt: "Lancha Triton 26 privativa em Ubatuba com capacidade para 11 pessoas",
    },
    {
        src: "/images/triton/hero-mobile-3.webp",
        alt: "Detalhes do estofado e motor 250 HP da lancha da RF Turismo em Ubatuba",
    },
]

const carouselCards = [
    { title: "Passeio de Lancha",     imageUrl: "/images/hero-carousel/slide-1.avif", alt: "Lancha moderna navegando em águas cristalinas em Ubatuba" },
    { title: "Litoral Norte SP",      imageUrl: "/images/hero-carousel/slide-2.avif", alt: "Enseada tropical com lanchas ancoradas em Ubatuba" },
    { title: "Ilha Anchieta",         imageUrl: "/images/hero-carousel/slide-3.avif", alt: "Praia paradisíaca no pôr do sol em Ubatuba" },
    { title: "Pôr do Sol no Mar",     imageUrl: "/images/hero-carousel/slide-4.avif", alt: "Passageiros mergulhando ao redor da lancha em Ubatuba" },
    { title: "Passeio Família",       imageUrl: "/images/hero-carousel/slide-5.avif", alt: "Passeio premium exclusivo para casais e famílias em Ubatuba" },
]

const menuItems = [
    { name: 'Nossa Lancha', href: '#frota' },
    { name: 'Roteiros', href: '#servicos' },
    { name: 'Valores', href: '#valores' },
    { name: 'FAQ', href: '#faq' },
]

export function HeroSection() {
    const [menuState, setMenuState] = useState(false)
    return (
        <>
            <header className="absolute inset-x-0 top-0 z-50">
                <nav
                    data-state={menuState && 'active'}
                    className="group w-full border-b border-white/20 bg-white/10 backdrop-blur-md">
                    <div className="m-auto max-w-7xl px-6">
                        <div className="flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">
                            <div className="flex w-full justify-between lg:w-auto">
                                <Link
                                    href="/"
                                    aria-label="home"
                                    className="flex items-center space-x-2 text-white">
                                    <Logo />
                                </Link>

                                <button
                                    onClick={() => setMenuState(!menuState)}
                                    aria-label={menuState == true ? 'Fechar Menu' : 'Abrir Menu'}
                                    className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden text-white">
                                    <Menu className="group-data-[state=active]:rotate-180 group-data-[state=active]:scale-0 group-data-[state=active]:opacity-0 m-auto size-6 duration-200" />
                                    <X className="group-data-[state=active]:rotate-0 group-data-[state=active]:scale-100 group-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200" />
                                </button>
                            </div>

                            <div className="bg-black/90 group-data-[state=active]:block lg:group-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border border-white/20 p-6 shadow-2xl md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none">
                                <div className="lg:pr-4">
                                    <ul className="space-y-6 text-base lg:flex lg:gap-8 lg:space-y-0 lg:text-sm">
                                        {menuItems.map((item, index) => (
                                            <li key={index}>
                                                <Link
                                                    href={item.href}
                                                    onClick={() => setMenuState(false)}
                                                    className="text-white/80 hover:text-white block duration-150">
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
                                        className="bg-[#C86428] text-white hover:bg-[#B0531C] border-none font-medium h-10 px-6 rounded-full shadow-md shadow-[#C86428]/25 transition-colors">
                                        <Link href="https://wa.me/5512996125606?text=Ol%C3%A1!%20Gostaria%20de%20reservar%20um%20passeio%20na%20lancha%20Triton%2026.">
                                            <span>Falar no WhatsApp</span>
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>
            </header>

            <div className="hero-wrapper">
                <section className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#06242E]">
                    {/* Fundo Desktop: 3 imagens da Triton 26 cobrindo Hero + faixa de Destinos como uma única imagem */}
                    <div className="hidden md:block absolute inset-0 z-0" aria-hidden="true">
                        {heroDesktopSlides.map((slide, idx) => (
                            <img
                                key={slide.src}
                                src={slide.src}
                                alt={idx === 0 ? slide.alt : ""}
                                fetchPriority={idx === 0 ? "high" : "low"}
                                style={{ animationDelay: `${idx * 6}s` }}
                                className={cn(
                                    "rf-hero-slide absolute inset-0 w-full h-full object-cover",
                                    slide.position
                                )}
                            />
                        ))}
                    </div>

                    {/* Fundo Mobile: 3 imagens verticais dedicadas cobrindo Hero + faixa de Destinos sem corte */}
                    <div className="block md:hidden absolute inset-0 z-0" aria-hidden="true">
                        {heroMobileSlides.map((slide, idx) => (
                            <img
                                key={slide.src}
                                src={slide.src}
                                alt={idx === 0 ? slide.alt : ""}
                                fetchPriority={idx === 0 ? "high" : "low"}
                                style={{ animationDelay: `${idx * 6}s` }}
                                className="rf-hero-slide absolute inset-0 w-full h-full object-cover object-center"
                            />
                        ))}
                    </div>

                    {/* Scrim localizado contínuo: no mobile protege topo (texto) e base (CTA + destinos), deixando a lancha 100% livre no centro */}
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 z-0 md:hidden bg-[linear-gradient(to_bottom,rgba(6,36,46,0.78)_0%,rgba(6,36,46,0.52)_28%,rgba(6,36,46,0.06)_44%,rgba(6,36,46,0.06)_68%,rgba(6,36,46,0.82)_86%,rgba(6,36,46,0.92)_100%)]"
                    />
                    <div
                        aria-hidden="true"
                        className="hidden md:block absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(6,36,46,0.82)_0%,rgba(6,36,46,0.44)_44%,rgba(6,36,46,0.06)_74%),linear-gradient(to_top,rgba(6,36,46,0.74)_0%,rgba(6,36,46,0.42)_18%,rgba(6,36,46,0)_44%)]"
                    />

                    {/* Conteúdo principal da Hero: no mobile texto no topo + lancha livre no meio + CTA na base */}
                    <div className="relative z-10 flex-1 flex flex-col justify-between lg:flex-row lg:items-center w-full max-w-7xl mx-auto px-6 md:px-12 pt-24 pb-6 lg:pt-28 lg:pb-12">
                        <div className="flex flex-1 flex-col justify-between lg:flex-row lg:items-end lg:justify-between lg:gap-12 w-full">
                            {/* Texto Principal à Esquerda (split topo/base no mobile, agrupado no desktop) */}
                            <div className="flex flex-1 flex-col justify-between lg:flex-none mx-auto w-full max-w-xl text-left lg:ml-0 lg:w-1/2 text-white">
                                {/* Bloco Superior: badge + H1 + subtítulo (acima da lancha no mobile) */}
                                <div>
                                    <p className="inline-flex items-center gap-2 rounded-full border border-[#F2A463]/35 bg-[#06242E]/65 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#F7D7BA] backdrop-blur-md">
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#E58E3C]" aria-hidden="true" />
                                        <span>Itaguá · Ubatuba</span>
                                        <span aria-hidden="true">•</span>
                                        <span>Lancha para até 11 pessoas</span>
                                    </p>

                                    <h1 className="mt-3.5 font-heading text-balance text-3xl sm:text-4xl font-light tracking-[-0.025em] leading-[1.06] md:text-5xl xl:text-6xl drop-shadow-lg">
                                        Passeio de Lancha Privativo em Ubatuba
                                    </h1>

                                    <p className="mt-3 sm:mt-5 text-[15px] sm:text-lg leading-relaxed text-white/90 drop-shadow-md max-w-lg">
                                        Roteiros exclusivos para Ilha das Couves e Ilha Anchieta a bordo da nossa lancha Triton 26.
                                        <span className="hidden sm:inline">
                                            {" "}Saída do Itaguá com marinheiro habilitado e credenciamento oficial para desembarque.
                                        </span>
                                    </p>
                                </div>

                                {/* Bloco Inferior: botão CTA em cobre náutico + destinos (ancorado na base no mobile) */}
                                <div className="mt-auto pt-44 sm:pt-48 lg:pt-0 lg:mt-8">
                                    <div className="max-w-sm">
                                        <Link
                                            href="https://wa.me/5512996125606?text=Ol%C3%A1!%20Gostaria%20de%20consultar%20datas%20e%20valores%20do%20passeio%20de%20lancha%20em%20Ubatuba."
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="bg-[#06242E]/55 backdrop-blur-md hover:bg-[#06242E]/75 transition-colors relative grid grid-cols-[1fr_auto] items-center rounded-full border border-[#F2A463]/40 pr-1.5 shadow-xl group h-14"
                                        >
                                            <MessageCircle className="text-[#F2A463] absolute inset-y-0 left-5 my-auto size-5" />

                                            <div className="w-full bg-transparent pl-12 text-left text-sm sm:text-base text-white font-medium">
                                                Reservar pelo WhatsApp
                                            </div>

                                            <div>
                                                <span className="inline-flex h-11 items-center justify-center rounded-full bg-[#C86428] px-4 sm:px-5 text-sm font-semibold text-white shadow-md transition-colors group-hover:bg-[#B0531C]">
                                                    <span className="hidden md:inline">Reservar</span>
                                                    <SendHorizonal
                                                        className="size-4 md:hidden"
                                                        strokeWidth={2}
                                                    />
                                                </span>
                                            </div>
                                        </Link>
                                    </div>

                                    <p className="mt-3.5 text-xs sm:text-sm text-white/80 font-sans tracking-wide">
                                        Ilha das Couves · Ilha Anchieta · Privativo ou Compartilhado
                                    </p>
                                </div>
                            </div>

                            {/* Carrossel de Cards à Direita (apenas desktop para manter a Hero mobile limpa) */}
                            <div className="hidden lg:flex mt-16 lg:mt-0 lg:w-1/2 justify-end overflow-visible">
                                <div className="w-full mask-image-linear-to-l overflow-visible -mr-6 lg:-mr-0">
                                    <Marquee className="[--duration:40s] [--gap:1.5rem]">
                                        {carouselCards.map((card, idx) => (
                                            <MarqueeCard key={idx} card={card} />
                                        ))}
                                    </Marquee>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Faixa de Destinos integrada ao mesmo fundo contínuo da Hero (sem corte) */}
                    <div className="relative z-10 w-full border-t border-white/10 bg-[#06242E]/25 py-5 md:py-7 backdrop-blur-[2px]">
                        <LogoMarquee />
                    </div>
                </section>
            </div>
        </>
    )
}

function MarqueeCard({ card }: { card: { title: string, imageUrl: string, alt: string } }) {
    const [hasError, setHasError] = useState(false)

    return (
        <div className="relative w-48 h-64 sm:w-56 sm:h-72 md:w-64 md:h-80 rounded-2xl overflow-hidden shadow-2xl flex-shrink-0 bg-transparent cursor-pointer group">
            {hasError ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#094F5F] text-white">
                    <span className="text-white/50 text-sm mt-2">Imagem Indisponível</span>
                </div>
            ) : (
                <img
                    src={card.imageUrl}
                    alt={card.alt}
                    onError={() => setHasError(true)}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
            )}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,white/20%,transparent_70%)] pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 text-white pointer-events-none">
                <p className="font-heading font-light tracking-[-0.025em] text-sm sm:text-lg md:text-xl leading-tight drop-shadow-md group-hover:scale-105 transition-transform">
                    {card.title}
                </p>
            </div>
        </div>
    )
}

const Logo = ({ className }: { className?: string }) => {
    return (
        <div className={cn("flex items-center gap-3", className)}>
            <img
                src="/images/logo-rf-sv1.svg"
                alt="RF Turismo Logo"
                className="h-10 md:h-12 w-auto object-contain brightness-0 invert"
            />
            <span className="font-heading font-light text-lg md:text-xl text-white tracking-[-0.025em]">
                RF Turismo
            </span>
        </div>
    )
}
