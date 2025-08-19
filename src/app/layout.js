import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Head from "next/head";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "DCS International Trading Company ",
    template:
      "%s - DCS International Trading Company | 100% Indian Human Hair Products",
  },

  description:
    "DCS International Trading Company is one of the biggest manufacturers and exporters of 100% Indian Human Hair. Offering Double Drawn, Single Drawn, Remy & Non-Remy Hair Extensions, Weaves, Closures, Bulk Hair & more in Straight, Wavy, and Curly styles (5” to 38”). Over 45 years of excellence, supplying 50 tons monthly worldwide.",
  keywords:
    "DCS International Trading Company, Indian human hair, Remy hair, Non-Remy hair, double drawn hair, single drawn hair, hair extensions, hair weaves, closures, wigs, bulk hair, human hair exporter, human hair manufacturer, wholesale hair supplier, India hair export",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title:
      "DCS International Trading Company - Premium 100% Indian Human Hair Products",
    description:
      "Trusted for 45+ years, DCS International manufactures and exports premium human hair products worldwide. From weaves to extensions, closures to wigs — discover our superior quality with unmatched service.",
    url: "http://localhost:3000",
    site_name: "DCS International Trading Company",
    images: [
      {
        url: "/favicon.ico",
        width: 1200,
        height: 630,
        alt: "DCS International Trading Company - Indian Human Hair Exporter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "DCS International - Leading Manufacturer & Exporter of Indian Human Hair",
    description:
      "Explore 100% Indian Human Hair Weaves, Extensions, Closures, Wigs & more from DCS International. 45+ years of global trust, exporting 50 tons monthly worldwide.",
    image: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <Head>
        <title>{metadata.title.default}</title>
        <meta name="description" content={metadata.description} />
        <meta name="keywords" content={metadata.keywords} />
        <meta name="robots" content="index, follow" />

        {/* Open Graph meta tags */}
        <meta property="og:title" content={metadata.openGraph.title} />
        <meta
          property="og:description"
          content={metadata.openGraph.description}
        />
        <meta property="og:url" content={metadata.openGraph.url} />
        <meta property="og:site_name" content={metadata.openGraph.site_name} />
        <meta property="og:image" content={metadata.openGraph.images[0].url} />
        <meta
          property="og:image:width"
          content={metadata.openGraph.images[0].width}
        />
        <meta
          property="og:image:height"
          content={metadata.openGraph.images[0].height}
        />

        {/* Twitter meta tags */}
        <meta name="twitter:card" content={metadata.twitter.card} />
        <meta name="twitter:title" content={metadata.twitter.title} />
        <meta
          name="twitter:description"
          content={metadata.twitter.description}
        />
        <meta name="twitter:image" content={metadata.twitter.image} />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
