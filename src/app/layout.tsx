import type { Metadata, Viewport } from "next";
import { Anton, Inter, Geist_Mono } from "next/font/google";
import { site } from "@/lib/site";
import { getPublicSeo } from "@/lib/public-seo";
import { IMMEDIATE_SCRIPT } from "@/lib/immediate";
import { THEME_SCRIPT } from "@/lib/theme";
import { JsonLd, organizationLd, websiteLd } from "@/lib/seo";
import "./globals.css";

// swap: Anton is the brand, so it must always arrive. It is preloaded and
// small (one weight, latin only), and next/font sizes the fallback to Anton's
// metrics so the swap doesn't shift the layout.
const display = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "optional", preload: false });

const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "optional", preload: false });

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPublicSeo();
  return {
    metadataBase: new URL(site.url),
    title: { default: seo.title, template: "%s — Ruyalab" },
    description: seo.description,
    applicationName: site.name,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    publisher: site.name,
    category: "technology",
    keywords: [
      "creative technology studio",
      "web design and development",
      "Next.js development",
      "AI product development",
      "WebGL and 3D websites",
      "headless WordPress",
      "product engineering",
    ],
    alternates: { canonical: "/" },
    formatDetection: { telephone: false, email: false, address: false },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: seo.title,
      description: seo.description,
      url: "/",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f2ee" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0d" },
  ],
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const seo = await getPublicSeo();
  return (
    // The theme script sets data-theme before hydration, hence the warning opt-out.
    <html lang="en" data-ga={site.gaId} className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <JsonLd data={[organizationLd(seo.description), websiteLd(seo.description)]} />
      </head>
      <body>
        {children}
        <script dangerouslySetInnerHTML={{ __html: IMMEDIATE_SCRIPT }} />
      </body>
    </html>
  );
}
