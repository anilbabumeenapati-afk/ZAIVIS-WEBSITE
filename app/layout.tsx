import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZAIVIS — Intelligence, Engineered",
  description:
    "ZAIVIS builds the data platforms, intelligent software, and AI systems behind what comes next.",
  metadataBase: new URL("https://www.zaivis.co.in"),
  openGraph: {
    title: "ZAIVIS — Intelligence, Engineered",
    description: "Data. Intelligence. Impact.",
    siteName: "ZAIVIS",
    type: "website",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.zaivis.co.in/#organization",
  name: "ZAIVIS",
  legalName: "ZAIVIS SYSTEMS PRIVATE LIMITED",
  alternateName: ["Zaivis", "Zaivis Systems"],
  url: "https://www.zaivis.co.in",
  logo: "https://www.zaivis.co.in/brand/zaivis-ink.png",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
