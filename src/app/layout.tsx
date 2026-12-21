import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { FloatingWhatsappButton } from "@/components/ui/floating-whatsapp-button";
import { CookieConsentBanner } from "@/components/ui/cookie-consent-banner";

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
  weight: ["300", "400", "500"],
});

const SITE_URL = "https://rfpasseiosdelanchaubatuba.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "RF Turismo Ubatuba — Passeios de Lancha Privativos e Compartilhados",
  description:
    "Passeios exclusivos de lancha pelas ilhas mais bonitas de Ubatuba com saída do Itaguá. Frota própria, tripulação habilitada e credenciamento oficial para desembarque na Ilha das Couves.",
  keywords: [
    "passeio de lancha Ubatuba",
    "lancha privativa Ubatuba",
    "passeio Ilha das Couves",
    "passeio Ilha Anchieta",
    "aluguel de lancha Ubatuba",
    "RF Turismo Ubatuba",
    "passeio de barco Itaguá Ubatuba",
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
    title: "RF Turismo Ubatuba — Passeios de Lancha em Ubatuba",
    description:
      "Passeios exclusivos de lancha nas ilhas mais bonitas de Ubatuba. Operadora credenciada para desembarque na Ilha das Couves. Reserve pelo WhatsApp!",
    url: SITE_URL,
    siteName: "RF Turismo Ubatuba",
    images: [
      {
        url: "/og-rf-logo.png",
        width: 1200,
        height: 630,
        alt: "RF Turismo Ubatuba — Passeios Náuticos",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RF Turismo Ubatuba — Passeios de Lancha em Ubatuba",
    description:
      "Passeios exclusivos de lancha nas ilhas mais bonitas de Ubatuba. Operadora credenciada para desembarque na Ilha das Couves.",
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
      name: "RF Turismo Ubatuba — Passeios de Lancha",
      inLanguage: "pt-BR",
      description:
        "Passeios exclusivos de lancha em Ubatuba com frota própria e credenciamento oficial para desembarque na Ilha das Couves.",
    },
    {
      "@type": ["LocalBusiness", "TravelAgency", "TouristInformationCenter"],
      "@id": `${SITE_URL}/#business`,
      name: "RF Turismo Ubatuba - Passeios de Lancha",
      alternateName: "RF Turismo",
      url: SITE_URL,
      image: `${SITE_URL}/og-rf-logo.png`,
      logo: `${SITE_URL}/images/logo-rf-sv1.svg`,
      telephone: "+55-12-99612-5606",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Av. Leovigildo Dias Vieira, 810",
        addressLocality: "Ubatuba",
        addressRegion: "SP",
        postalCode: "11688-600",
        addressCountry: "BR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: -23.4525,
        longitude: -45.0588,
      },
      areaServed: [
        { "@type": "City", name: "Ubatuba" },
        { "@type": "Place", name: "Ilha das Couves, Ubatuba" },
        { "@type": "Place", name: "Ilha Anchieta, Ubatuba" },
        { "@type": "Place", name: "Praia do Itaguá, Ubatuba" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "08:00",
          closes: "22:00",
        },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        reviewCount: "119",
        bestRating: "5",
      },
      sameAs: ["https://www.instagram.com/rfturismoubatuba/"],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+55-12-99612-5606",
        contactType: "reservations",
        areaServed: "BR",
        availableLanguage: ["Portuguese"],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Posso levar crianças? Como funcionam os valores e taxas?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Crianças são muito bem-vindas a bordo! De 0 a 3 anos geralmente é cortesia; de 4 a 6 anos paga meia tarifa; a partir de 7 anos aplica-se tarifa integral. Essas condições podem ser conversadas diretamente pelo WhatsApp, dependendo da situação. A taxa de embarque (R$30,00) é informada no momento da reserva.",
          },
        },
        {
          "@type": "Question",
          name: "O que está incluído no valor do passeio?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Navegação com tripulação habilitada, coletes salva-vidas, paradas conforme o roteiro escolhido e toda a estrutura de segurança da lancha. Itens como churrasco a bordo podem ser incluídos mediante consulta.",
          },
        },
        {
          "@type": "Question",
          name: "Os passeios acontecem com qualquer condição de tempo?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Não. Todos os nossos roteiros são sujeitos às condições do mar e do clima. Caso não seja seguro navegar, remarcamos sua data sem custo adicional.",
          },
        },
        {
          "@type": "Question",
          name: "Posso desembarcar na Ilha das Couves em qualquer roteiro?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "O desembarque na Ilha das Couves está disponível no Roteiro Norte Completo, sujeito à disponibilidade — somos uma das empresas credenciadas para esse desembarque.",
          },
        },
        {
          "@type": "Question",
          name: "Qual a diferença entre passeio compartilhado e privativo?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No compartilhado, você reserva assentos e divide a lancha com outros passageiros, num roteiro fixo. No privativo, a lancha é só do seu grupo — você escolhe o roteiro, o tempo em cada parada e o ritmo do passeio.",
          },
        },
        {
          "@type": "Question",
          name: "Quanto tempo dura o passeio?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Temos roteiros de 3h (Norte Express) e de 6h (Norte Completo e Sul Completo). A duração exata pode variar conforme condições do mar.",
          },
        },
        {
          "@type": "Question",
          name: "Como faço para reservar?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "É simples: fale com a gente pelo WhatsApp, escolha o roteiro e a data na nossa lancha Triton 26 (até 11 lugares) e pronto — te passamos todos os detalhes de embarque no Itaguá.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
        <CookieConsentBanner />
        <FloatingWhatsappButton />
      </body>
    </html>
  );
}
