import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://vedhahomes.com"),
  title: "Vedha | Modern Spaces. Rooted in Chennai.",
  description:
    "Vedha crafts sustainable, architecturally distinguished residences and developments rooted in South Indian architectural heritage and coastal living.",
  keywords: [
    "Vedha Real Estate",
    "Chennai Luxury Homes",
    "ECR Villas",
    "Adyar Apartments",
    "South Indian Architecture",
    "Tropical Architecture",
    "Chennai Properties",
  ],
  authors: [{ name: "Vedha Developments" }],
  openGraph: {
    title: "Vedha | Modern Spaces. Rooted in Chennai.",
    description:
      "Crafting sustainable, architecturally distinguished residences that celebrate South Indian coastal breezes, natural stone, and timeless courtyard living.",
    url: "https://vedhahomes.com",
    siteName: "Vedha Real Estate",
    images: [
      {
        url: "/images/hero/hero-1.png",
        width: 1200,
        height: 630,
        alt: "Vedha Real Estate Chennai",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#141518",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased selection:bg-[#B4654A] selection:text-white">
        {children}
      </body>
    </html>
  );
}
