import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://happyscoops.com"),
  title: "Happy Scoops Ice Cream | Family-Owned Ice Cream Shop in Voorhees, NJ",
  description:
    "Happy Scoops is your go-to destination for delicious ice cream treats in Voorhees, NJ. Handcrafted sundaes, creamy milkshakes, waffles, cookies, brownies & custom ice cream creations. Bringing Happiness, One Scoop at a Time.",
  keywords: [
    "Happy Scoops Ice Cream",
    "Ice Cream Voorhees NJ",
    "Best Ice Cream Voorhees",
    "Ice Cream Near Me",
    "Family-Owned Ice Cream Shop",
    "Milkshakes Voorhees",
    "Sundaes Voorhees",
    "Dessert Shop Voorhees",
    "South Jersey Ice Cream",
    "Voorhees Township Ice Cream",
    "Ice Cream Shop NJ",
    "Custom Sundaes",
    "Hand Dipped Ice Cream",
    "Soft Serve Voorhees",
  ],
  authors: [{ name: "Happy Scoops LLC" }],
  icons: {
    icon: "/images/LOGO.webp",
  },
  openGraph: {
    title: "Happy Scoops Ice Cream | Voorhees, NJ",
    description:
      "Handcrafted sundaes, creamy milkshakes, delicious waffles, brownies, cookies, and customizable ice cream creations served with a smile. Bringing Happiness, One Scoop at a Time.",
    url: "https://happyscoops.com",
    siteName: "Happy Scoops Ice Cream",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/Happy Scoops Restaurant Enterance.webp",
        width: 1200,
        height: 630,
        alt: "Happy Scoops Ice Cream - Voorhees, NJ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Happy Scoops Ice Cream | Voorhees, NJ",
    description:
      "Handcrafted sundaes, creamy milkshakes, and custom ice cream creations. Bringing Happiness, One Scoop at a Time.",
    images: ["/images/Happy Scoops Restaurant Enterance.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://happyscoops.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "IceCreamShop"],
    name: "Happy Scoops Ice Cream",
    description:
      "Family-owned ice cream shop in Voorhees, NJ offering handcrafted sundaes, milkshakes, waffles, cookies, brownies, and custom ice cream creations.",
    url: "https://happyscoops.com",
    telephone: "609-472-6590",
    email: "happyscoopsllc@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "300 White Horse Rd",
      addressLocality: "Voorhees Township",
      addressRegion: "NJ",
      postalCode: "08043",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "39.8459",
      longitude: "-74.9563",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Wednesday", "Thursday", "Monday", "Tuesday"],
        opens: "16:30",
        closes: "20:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Friday",
        opens: "16:30",
        closes: "21:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "15:30",
        closes: "21:30",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.7",
      reviewCount: "90",
      bestRating: "5",
    },
    sameAs: [
      "https://www.facebook.com/p/Happy-Scoops-61563536492463/",
      "https://www.instagram.com/happyscoops.icecream/",
    ],
    priceRange: "$$",
    servesCuisine: ["Ice Cream", "Desserts", "Milkshakes"],
    hasMenu: {
      "@type": "Menu",
      name: "Happy Scoops Menu",
      hasMenuSection: [
        { "@type": "MenuSection", name: "Hand Dipped Ice Cream" },
        { "@type": "MenuSection", name: "Milkshakes" },
        { "@type": "MenuSection", name: "Sundaes" },
        { "@type": "MenuSection", name: "Soft Serve" },
        { "@type": "MenuSection", name: "Extras" },
      ],
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <meta name="geo.region" content="US-NJ" />
        <meta name="geo.placename" content="Voorhees Township" />
        <meta name="geo.position" content="39.8459;-74.9563" />
        <meta name="ICBM" content="39.8459, -74.9563" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}