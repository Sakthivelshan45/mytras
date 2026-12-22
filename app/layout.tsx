import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mytras.example"),
  title: {
    default: "MYTRAS Design Studio | Coimbatore",
    template: "%s | MYTRAS Design Studio",
  },
  description:
    "Custom stitching, designer blouses, bridal and festive wear from MYTRAS Design Studio in Saravanampatti, Coimbatore.",
  openGraph: {
    title: "MYTRAS Design Studio | Coimbatore",
    description: "Custom stitching, designer blouses, bridal and festive wear in Saravanampatti, Coimbatore.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
