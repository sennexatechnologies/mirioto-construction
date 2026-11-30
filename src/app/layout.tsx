import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteDescription, siteTitle } from "../content";
import { siteOrigin } from "./site-origin";
import "../index.css";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  metadataBase: siteOrigin,
  robots: { index: false, follow: false },
  icons: { icon: "/mirioto.svg" },
  openGraph: {
    type: "website",
    locale: "en_KE",
    title: siteTitle,
    description: siteDescription,
    ...(siteOrigin && {
      images: [{ url: "/images/hero.webp", alt: "Illustrative construction equipment" }],
    }),
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-KE">
      <body>{children}</body>
    </html>
  );
}
