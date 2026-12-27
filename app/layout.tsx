import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE } from "@/lib/site";

// What shows when the link is shared (WhatsApp, X, LinkedIn). Search-engine text is unchanged.
const SHARE_TITLE = "Martins Oyedele | Building tech for Africa's biggest problems";
const SHARE_DESC = "CS student in Lagos building fintech and agritech for Africa. See my live projects, how I build, and partner with me.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  alternates: { canonical: "/" },
  authors: [{ name: SITE.name, url: SITE.url }],
  openGraph: { type: "website", url: SITE.url, siteName: SITE.name, title: SHARE_TITLE, description: SHARE_DESC, locale: "en_NG", images: [{ url: "/share.jpg", width: 1200, height: 630, type: "image/jpeg", alt: SHARE_TITLE }] },
  twitter: { card: "summary_large_image", title: SHARE_TITLE, description: SHARE_DESC, creator: "@martinsoyedele_", images: ["/share.jpg"] },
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
      jobTitle: "Computer science student and builder",
      description: SITE.description,
      address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "University of Lagos" },
      knowsAbout: ["Fintech", "Agritech", "Software engineering", "Backend engineering"],
      sameAs: [SITE.portfolio, SITE.socials.github, SITE.socials.linkedin, SITE.socials.instagram, SITE.socials.x, SITE.socials.youtube, SITE.socials.links],
    },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, publisher: { "@id": `${SITE.url}/#person` } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><link rel="preconnect" href="https://images.unsplash.com" /></head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#belief" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-black">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
