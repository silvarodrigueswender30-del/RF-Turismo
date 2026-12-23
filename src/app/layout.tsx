import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { FloatingWhatsappButton } from "@/components/ui/floating-whatsapp-button";
import { CookieConsentBanner } from "@/components/ui/cookie-consent-banner";
import { NauticalSprite } from "@/components/ui/nautical-sprite";
import { FAQ_ITEMS, RF_CONTACT } from "@/config/rf-facts.config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const SITE_URL = RF_CONTACT.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Passeio de Lancha em Ubatuba com Operação Regularizada | RF Turismo",
  description:
    "Passeio de lancha compartilhado ou privativo em Ubatuba na Triton 26 (até 11 pessoas). Operação regularizada com alvará e marinheiros MAC e ESEP. Ilha dos Porcos, Praia da Almada e Prumirim.",
  keywords: [
    "passeio de lancha Ubatuba",
    "passeio de barco Ubatuba",
    "lancha privativa Ubatuba",
    "passeio compartilhado Ubatuba",
    "passeio de lancha Ilha dos Porcos",
    "passeio de lancha Prumirim",
    "passeio de lancha Praia da Almada",
    "Ilha Rachada Ubatuba",
    "RF Turismo Ubatuba",
    "Ilha das Couves Ubatuba",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Passeio de Lancha em Ubatuba | RF Turismo",
    description:
      "Operação regularizada com alvará, embarcação Triton 26 (até 11 pessoas) e marinheiros habilitados MAC e ESEP. Roteiro pelas ilhas e piscinas naturais de Ubatuba.",
    url: SITE_URL,
    siteName: "RF Turismo Ubatuba",
    images: [
      {
        url: "/og-rf-logo.png",
        width: 1200,
        height: 630,
        alt: "RF Turismo Ubatuba — Passeio de Lancha Regularizado",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Passeio de Lancha em Ubatuba | RF Turismo",
    description:
      "Passeio compartilhado ou privativo na Triton 26 (até 11 pessoas) com operação regularizada em Ubatuba.",
    images: ["/og-rf-logo.png"],
  },
  other: {
    "geo.region": "BR-SP",
    "geo.placename": "Ubatuba",
    "geo.position": "-23.4525;-45.0588",
    ICBM: "-23.4525, -45.0588",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "RF Turismo Ubatuba — Passeio de Lancha",
      inLanguage: "pt-BR",
    },
    {
      "@type": ["LocalBusiness", "TravelAgency"],
      "@id": `${SITE_URL}/#business`,
      name: "RF Turismo Ubatuba",
      url: SITE_URL,
      image: `${SITE_URL}/og-rf-logo.png`,
      logo: `${SITE_URL}/images/logo-rf-sv1.svg`,
      telephone: "+55-12-99612-5606",
      priceRange: "R$ 250 - R$ 2.700",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Av. Leovigildo Dias Vieira, 810",
        addressLocality: "Ubatuba",
        addressRegion: "SP",
        postalCode: "11688-600",
        addressCountry: "BR",
      },
      areaServed: [
        { "@type": "City", name: "Ubatuba" },
        { "@type": "Place", name: "Ilha dos Porcos, Ubatuba" },
        { "@type": "Place", name: "Praia da Almada, Ubatuba" },
        { "@type": "Place", name: "Ilha do Prumirim, Ubatuba" },
        { "@type": "Place", name: "Ilha Rachada, Ubatuba" },
        { "@type": "Place", name: "Ilha das Couves, Ubatuba" },
      ],
      sameAs: [RF_CONTACT.instagramUrl],
    },
    {
      "@type": "TouristTrip",
      "@id": `${SITE_URL}/#trip`,
      name: "Passeio de Lancha pelas Ilhas e Piscinas Naturais de Ubatuba",
      description:
        "Passeio compartilhado ou privativo a bordo da lancha Triton 26 (até 11 passageiros), com operação regularizada, alvará e marinheiros habilitados MAC e ESEP.",
      touristType: ["Famílias", "Casais", "Grupos"],
      provider: { "@id": `${SITE_URL}/#business` },
      itinerary: {
        "@type": "ItemList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ilha das Couves" },
          { "@type": "ListItem", position: 2, name: "Ilha Rachada" },
          { "@type": "ListItem", position: 3, name: "Ilha dos Porcos" },
          { "@type": "ListItem", position: 4, name: "Praia da Almada" },
          { "@type": "ListItem", position: 5, name: "Ilha do Prumirim" },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Início",
          item: SITE_URL,
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} antialiased bg-white text-[#0B2530]`}
      >
        <NauticalSprite />
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#0B2530] focus:px-4 focus:py-2 focus:text-white"
        >
          Ir para o conteúdo principal
        </a>
        {children}
        <CookieConsentBanner />
        <FloatingWhatsappButton />
      </body>
    </html>
  );
}
