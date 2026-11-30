import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { SITE } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Inside Code — Digital Studio & Software House Semarang",
    template: "%s — Inside Code",
  },
  description:
    "Inside Code merancang website berkinerja tinggi, sistem informasi custom, dan dashboard IoT untuk UMKM, startup, dan pelaku usaha di Indonesia.",
  keywords: [
    "jasa pembuatan website Semarang",
    "software house Semarang",
    "web UMKM",
    "custom web app",
    "dashboard IoT",
    "Inside Code",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE.url,
    siteName: SITE.name,
    title: "Inside Code — Di Balik Setiap Baris Kode, Ada Cerita.",
    description:
      "Digital studio & software house dari Semarang. Website UMKM, sistem informasi custom, dan dashboard IoT yang dibuat untuk tujuan nyata.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Inside Code — Digital Studio & Software House",
    description:
      "Website UMKM, custom web app, dan dashboard IoT. Dibangun dengan presisi di Semarang.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0F14",
  colorScheme: "dark",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.url}/icon.png`,
      },
      email: SITE.email,
      sameAs: [SITE.github, SITE.instagram],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE.url}/#service`,
      name: SITE.name,
      description:
        "Digital studio dan software house yang membangun website UMKM, aplikasi web custom, dan dashboard IoT.",
      url: SITE.url,
      image: `${SITE.url}/opengraph-image`,
      email: SITE.email,
      areaServed: "Indonesia",
      priceRange: "Rp2.500.000 - Rp30.000.000+",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Semarang",
        addressRegion: "Jawa Tengah",
        addressCountry: "ID",
      },
      sameAs: [SITE.github, SITE.instagram],
      knowsAbout: [
        "Web Development",
        "Software Engineering",
        "Internet of Things",
        "UI Design",
      ],
      parentOrganization: {
        "@id": `${SITE.url}/#organization`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <body>
        <a
          href="#konten"
          className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-sm bg-lime px-4 py-3 font-mono text-xs font-medium text-ink transition-transform focus:translate-y-0"
        >
          Langsung ke konten
        </a>
        <MotionProvider>
          <ScrollProgress />
          {children}
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </body>
    </html>
  );
}
