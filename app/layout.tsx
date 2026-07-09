import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const BASE_URL = "https://www.luorealty.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Zhongyuan Luo 阿罗 | REALTOR · Architect · Contractor | WeTrust Realty",
    template: "%s | Zhongyuan Luo – WeTrust Realty",
  },
  description:
    "Zhongyuan Luo (阿罗) is a licensed REALTOR (DRE 02245025), Architect (C-42119), and Contractor (1154692) serving the Greater Los Angeles and San Gabriel Valley area. Free concierge services for buyers and sellers at WeTrust Realty.",
  keywords: [
    "Zhongyuan Luo",
    "阿罗",
    "WeTrust Realty",
    "REALTOR San Gabriel Valley",
    "real estate agent Arcadia",
    "real estate agent Pasadena",
    "homes for sale SGV",
    "buyer agent Los Angeles",
    "seller agent Los Angeles",
    "architect realtor contractor",
    "free concierge real estate",
    "DRE 02245025",
    "626 realtor",
    "SGV homes",
    "San Gabriel Valley real estate",
  ],
  authors: [{ name: "Zhongyuan Luo", url: BASE_URL }],
  creator: "Zhongyuan Luo",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Zhongyuan Luo – WeTrust Realty",
    title: "Zhongyuan Luo 阿罗 | REALTOR · Architect · Contractor",
    description:
      "Licensed REALTOR, Architect & Contractor serving Greater LA. Free concierge services for buyers and sellers. Call (626) 995-6993.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Zhongyuan Luo – WeTrust Realty | REALTOR · Architect · Contractor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zhongyuan Luo 阿罗 | REALTOR · Architect · Contractor",
    description:
      "Licensed REALTOR, Architect & Contractor in Greater LA. Free concierge services. (626) 995-6993",
    images: ["/images/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Zhongyuan Luo",
  alternateName: "阿罗",
  description:
    "Licensed REALTOR, Architect, and Contractor serving the Greater Los Angeles and San Gabriel Valley area. Free concierge services for buyers and sellers.",
  url: BASE_URL,
  telephone: "(626) 995-6993",
  email: "z.luo@luorealty.com",
  address: {
    "@type": "PostalAddress",
    addressRegion: "CA",
    addressCountry: "US",
  },
  memberOf: {
    "@type": "Organization",
    name: "WeTrust Realty",
    url: BASE_URL,
  },
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: "REALTOR License",
      credentialCategory: "Professional License",
      identifier: "DRE 02245025",
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "Architect License",
      credentialCategory: "Professional License",
      identifier: "C-42119",
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "Contractor License",
      credentialCategory: "Professional License",
      identifier: "1154692",
    },
  ],
  sameAs: ["https://www.luorealty.com"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
