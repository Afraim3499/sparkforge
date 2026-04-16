import type { Metadata } from "next";
import { Poppins, Inter, Space_Mono } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SparkForge Studio | Web Development, Business Strategy & Digital Growth",
  description:
    "SparkForge Studio builds digital experiences that drive business growth. Expert web development, custom CRM, web app development, and strategic consulting for businesses ready to scale.",
  keywords: [
    "web development",
    "business strategy",
    "custom CRM",
    "web app development",
    "digital marketing",
    "SparkForge Studio",
    "digital agency",
  ],
  openGraph: {
    title: "SparkForge Studio | Build Digital Experiences That Drive Growth",
    description:
      "Expert web development, custom CRM, web app development, and strategic consulting. Clear strategy. Strong presentation. Practical execution.",
    type: "website",
    locale: "en_US",
    siteName: "SparkForge Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "SparkForge Studio | Digital Experiences That Drive Growth",
    description:
      "Expert web development, CRM, web apps, and business strategy consulting.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@id": "https://sparkforgestudio.com/#organization",
  "@type": "Organization",
  name: "SparkForge Studio",
  description:
    "SparkForge Studio builds digital experiences that drive business growth through expert web development, custom CRM solutions, web app development, and strategic consulting.",
  url: "https://sparkforgestudio.com",
  sameAs: [],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    availableLanguage: ["English"],
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "7 Awlfield Avenue",
    addressLocality: "London",
    addressRegion: "England",
    postalCode: "N17 7PD",
    addressCountry: "GB",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Web Development",
          description:
            "Professional websites with responsive design, CMS integration, and performance optimisation.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Web App & CRM Development",
          description:
            "Custom web applications and CRM systems that streamline operations and support sales.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Business Strategy & Consulting",
          description:
            "Market analysis, competitor research, and strategic planning for digital growth.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Digital Marketing & Visibility",
          description:
            "SEO, social media management, PPC advertising, and conversion tracking.",
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} ${spaceMono.variable} antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-bg text-txt font-body">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-accent focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
