import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  alternates: { canonical: "/" },
  authors: [{ name: SITE.name, url: SITE.url }],
  openGraph: { type: "website", url: SITE.url, siteName: SITE.name, title: SITE.title, description: SITE.description, locale: "en_NG" },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description, creator: "@martinsoyedele_" },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#0a0a0b", colorScheme: "dark" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE.url}/#person`,
      name: SITE.name,
      alternateName: [SITE.legalName, "MARS"],
      url: SITE.url,
      jobTitle: "Computer science student and software builder in Nigeria",
      description: SITE.description,
      address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
      affiliation: { "@type": "CollegeOrUniversity", name: "University of Lagos" },
      nationality: { "@type": "Country", name: "Nigeria" },
      knowsAbout: ["Computer science", "Fintech", "Agritech", "Software engineering", "Backend engineering", "Technology in Nigeria and Africa"],
      sameAs: [SITE.portfolio, SITE.socials.github, SITE.socials.linkedin, SITE.socials.instagram, SITE.socials.x, SITE.socials.youtube, SITE.socials.links],
    },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, publisher: { "@id": `${SITE.url}/#person` } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <body className="grain">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#belief" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-black">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
