import type { Metadata } from "next";
import { Barlow_Condensed, IBM_Plex_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AnimationProvider } from "@/components/motion";
import { CookieConsentProvider } from "@/components/legal/CookieConsentProvider";
import { STUDIO_INFO } from "@/data/studio";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://designstudio16.co.in"),
  title: {
    default: "DESIGN STUDIO 16 — Architecture, Urban Design & Interior Design",
    template: "%s | DESIGN STUDIO 16",
  },
  description:
    "Design Studio 16 is an architecture, urban design, and interior design practice in Nagpur led by Architect Abhijit Madhao Gaulkar.",
  icons: {
    icon: [
      { url: "/assets/favicon.ico" },
      { url: "/assets/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/assets/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    siteName: STUDIO_INFO.brandName,
    title: "DESIGN STUDIO 16 — Architecture, Urban Design & Interior Design",
    description:
      "Architectural, interior, urban design, and layout practice led by Architect Abhijit Madhao Gaulkar in Nagpur, Maharashtra.",
    images: [
      {
        url: "/assets/images/hero/hero-1.jpg",
        width: 1280,
        height: 830,
        alt: "Design Studio 16 architectural work",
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
      className={`${barlowCondensed.variable} ${manrope.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-[#F4F1EB] text-[#0B0B0D] antialiased">
        <AnimationProvider>
          <CookieConsentProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#0B0B0D] focus:px-4 focus:py-2 focus:text-sm focus:text-[#FFFFFF]"
            >
              Skip to main content
            </a>
            <SiteHeader />
            <main id="main-content">{children}</main>
            <SiteFooter />
          </CookieConsentProvider>
        </AnimationProvider>
      </body>
    </html>
  );
}
