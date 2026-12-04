/**
 * Site-wide configuration. Anything that must be real (domain, email, social
 * profiles) comes from environment variables so nothing is invented. Unset
 * values are omitted from the UI rather than replaced with placeholders.
 */

function resolveSiteUrl(): string {
  // Dashboard-entered values often carry stray whitespace or a trailing slash.
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
  if (configured) return configured;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export type SocialLink = { label: string; href: string };

function parseSocials(raw: string | undefined): SocialLink[] {
  // Format: "Label|https://url,Label|https://url"
  if (!raw) return [];
  return raw
    .split(",")
    .map((pair) => pair.split("|").map((s) => s.trim()))
    .filter(([label, href]) => label && href?.startsWith("https://"))
    .map(([label, href]) => ({ label, href }));
}

/** Defaults when CMS SEO settings are empty. */
export const DEFAULT_SEO = {
  title: "Ruyalab — Creative Technology Studio",
  description:
    "Ruyalab is an independent creative technology studio. Design, engineering and AI by the same team — shipping digital products, AI-powered experiences and high-craft websites.",
  tagline: "Design, engineering and AI — built for what comes next. By the same team.",
} as const;

export const site = {
  name: "Ruyalab",
  url: resolveSiteUrl(),
  title: DEFAULT_SEO.title,
  description: DEFAULT_SEO.description,
  tagline: DEFAULT_SEO.tagline,
  // Confirmed studio inbox; overridable per environment.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "contact@ruyalab.com",
  socials: parseSocials(process.env.NEXT_PUBLIC_SOCIAL_LINKS),
  // GA4 measurement ID. Public by design (it ships in the page).
  gaId: "G-G7Z9V7RN67",
} as const;

export const navItems = [
  { label: "Products", href: "/#products", id: "products" },
  { label: "Work", href: "/#work", id: "work" },
  { label: "Capabilities", href: "/#capabilities", id: "capabilities" },
  { label: "Studio", href: "/#studio", id: "studio" },
  { label: "Blog", href: "/blog", id: "blog" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;
