import { faqStructuredData, type LandingQuestion } from "./landing-faq";
import { ZOPB_ALTERNATE_DOWNLOAD_LINKS, ZOPB_DOWNLOAD_LINKS, ZOPB_LINKS } from "./landing-links";

export const ZOPB_SITE_URL = "https://zopb.zeaz.dev/";
export const ZOPB_SITE_TITLE = "Zopb: Run a team of AI agents on your computer";
export const ZOPB_SITE_DESCRIPTION =
  "A free desktop app that runs AI agents as a team on your own computer, with the ChatGPT, Claude, Gemini or Grok plan you already pay for, or your own model.";
export const ZOPB_SOCIAL_IMAGE_URL = `${ZOPB_SITE_URL}zopb-social.png`;
export const ZOPB_X_HANDLE = "@Zopb_";
const ZOPB_X_URL = "https://x.com/Zopb_";
const ZOPB_REPOSITORY_URL = "https://github.com/cvsz/zopb";
const ZOPB_PRODUCT_HUNT_URL = "https://www.producthunt.com/products/zopb-3";
const ZOPB_LICENSE_URL = "https://polyformproject.org/licenses/noncommercial/1.0.0/";
const ZOPB_ORGANIZATION_ID = `${ZOPB_SITE_URL}#organization`;
const ZOPB_WEBSITE_ID = `${ZOPB_SITE_URL}#website`;
const ZOPB_APPLICATION_ID = `${ZOPB_SITE_URL}#app`;
export const ZOPB_LOGO_URL = `${ZOPB_SITE_URL}icon-512x512.png`;
export const ZOPB_SOCIAL_IMAGE_ALT = "Meet Zopb on a dark grid background";

export const ZOPB_SOCIAL_IMAGE_META = [
  { property: "og:image", content: ZOPB_SOCIAL_IMAGE_URL },
  { property: "og:image:type", content: "image/png" },
  { property: "og:image:width", content: "1600" },
  { property: "og:image:height", content: "900" },
  { property: "og:image:alt", content: ZOPB_SOCIAL_IMAGE_ALT },
] as const;

export const ZOPB_SOCIAL_IMAGE_TAGS = {
  openGraph: ZOPB_SOCIAL_IMAGE_META,
  twitter: [
    { name: "twitter:image", content: ZOPB_SOCIAL_IMAGE_URL },
    { name: "twitter:image:alt", content: ZOPB_SOCIAL_IMAGE_ALT },
  ],
} as const;

export interface PageSocialImage {
  path: string;
  alt: string;
}

export const ZOPB_LEGAL_SOCIAL_IMAGE: PageSocialImage = {
  path: "/social/legal.jpg",
  alt: "Plain terms. No surprises. Zopb agents beside a paper map",
};

export function pageSocialImageMeta(image: PageSocialImage, siteUrl: string) {
  const url = new URL(image.path, siteUrl).toString();
  return {
    openGraph: [
      { property: "og:image", content: url },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1600" },
      { property: "og:image:height", content: "900" },
      { property: "og:image:alt", content: image.alt },
    ],
    twitter: [
      { name: "twitter:image", content: url },
      { name: "twitter:image:alt", content: image.alt },
    ],
  } as const;
}

const ZOPB_PRODUCTION_HOSTS = new Set(["zopb.zeaz.dev", "api.zopb.zeaz.dev"]);

export function siteUrlForPage(pageUrl: URL): string {
  return ZOPB_PRODUCTION_HOSTS.has(pageUrl.hostname) ? ZOPB_SITE_URL : `${pageUrl.origin}/`;
}

export interface ZopbApplicationFacts {
  version: string;
  screenshot: string;
}

export function zopbSoftwareApplication(facts: ZopbApplicationFacts) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": ZOPB_APPLICATION_ID,
    name: "Zopb",
    url: ZOPB_SITE_URL,
    image: ZOPB_SOCIAL_IMAGE_URL,
    description: ZOPB_SITE_DESCRIPTION,
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: "AI agent app",
    operatingSystem: [
      "macOS 13 or later (Apple silicon or Intel)",
      "Windows 10 or later (x64)",
      "Linux (x64 or arm64)",
    ],
    downloadUrl: [
      ZOPB_DOWNLOAD_LINKS.macos,
      ZOPB_ALTERNATE_DOWNLOAD_LINKS.macos,
      ZOPB_DOWNLOAD_LINKS.windows,
      ZOPB_DOWNLOAD_LINKS.linux,
      ZOPB_ALTERNATE_DOWNLOAD_LINKS.linux,
    ].map((path) => new URL(path, ZOPB_SITE_URL).toString()),
    featureList: [
      "Runs Codex, Claude Code, Gemini (Antigravity), Grok and OpenCode agents",
      "Uses your ChatGPT, Claude, Google AI Pro or Ultra, or Grok plan",
      "Any OpenAI-compatible model server, also one on your own computer",
      "Agents that work as a team and keep their workspace and history",
      "Chats, files and workspaces stay on your computer",
      "iPhone and Android apps that connect to your own computer",
      "Free for noncommercial use",
    ],
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    softwareVersion: facts.version,
    screenshot: facts.screenshot,
    license: ZOPB_LICENSE_URL,
    publisher: { "@id": ZOPB_ORGANIZATION_ID },
    sameAs: [ZOPB_REPOSITORY_URL, ZOPB_PRODUCT_HUNT_URL],
  } as const;
}

export type ZopbSoftwareApplication = ReturnType<typeof zopbSoftwareApplication>;

const ZOPB_ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ZOPB_ORGANIZATION_ID,
  name: "Zopb",
  url: ZOPB_SITE_URL,
  logo: ZOPB_LOGO_URL,
  sameAs: [
    ZOPB_REPOSITORY_URL,
    ZOPB_X_URL,
    ZOPB_LINKS.threads,
    ZOPB_LINKS.linkedin,
    ZOPB_LINKS.reddit,
    ZOPB_LINKS.instagram,
    ZOPB_LINKS.tiktok,
    ZOPB_LINKS.facebook,
    ZOPB_PRODUCT_HUNT_URL,
  ],
} as const;

const ZOPB_WEBSITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": ZOPB_WEBSITE_ID,
  name: "Zopb",
  url: ZOPB_SITE_URL,
  publisher: { "@id": ZOPB_ORGANIZATION_ID },
} as const;

export const ZOPB_SECURITY_HEADERS = {
  "Permissions-Policy": "camera=(), geolocation=(), microphone=(), payment=(), usb=()",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
} as const;

export function zopbRootHead(interLatinFont: string) {
  return {
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: ZOPB_SITE_TITLE },
      { name: "description", content: ZOPB_SITE_DESCRIPTION },
      { name: "application-name", content: "Zopb" },
      { name: "color-scheme", content: "dark" },
      { name: "theme-color", content: "#1a1a1a" },
    ],
    links: [
      {
        rel: "preload",
        as: "font" as const,
        type: "font/woff2",
        href: interLatinFont,
        crossorigin: "anonymous" as const,
      },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  };
}

const ZOPB_HOME_SOCIAL_IMAGE: PageSocialImage = {
  path: "/social/home.jpg",
  alt: "Models come and go. Your team stays. Zopb agents on a paper planet",
};

export interface HomePageHead {
  title: string;
  description: string;
  questions: readonly LandingQuestion[];
  path: string;
  openGraphLocale: string;
  alternates: readonly { hreflang: string; path: string }[];
}

export function zopbHomeHead(application: ZopbSoftwareApplication, siteUrl: string, page: HomePageHead) {
  const image = pageSocialImageMeta(ZOPB_HOME_SOCIAL_IMAGE, siteUrl);
  const url = new URL(page.path, ZOPB_SITE_URL).toString();
  const [fallback] = page.alternates;
  return {
    meta: [
      { title: page.title },
      { name: "description", content: page.description },
      { "script:ld+json": application },
      { "script:ld+json": ZOPB_ORGANIZATION },
      { "script:ld+json": ZOPB_WEBSITE },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Zopb" },
      { property: "og:locale", content: page.openGraphLocale },
      { property: "og:url", content: url },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      ...image.openGraph,
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: ZOPB_X_HANDLE },
      { name: "twitter:title", content: page.title },
      { name: "twitter:description", content: page.description },
      ...image.twitter,
      { "script:ld+json": faqStructuredData(page.questions) },
    ],
    links: [
      { rel: "canonical", href: url },
      ...page.alternates.map((alternate) => ({
        rel: "alternate",
        hreflang: alternate.hreflang,
        href: new URL(alternate.path, ZOPB_SITE_URL).toString(),
      })),
      ...(fallback
        ? [{ rel: "alternate", hreflang: "x-default", href: new URL(fallback.path, ZOPB_SITE_URL).toString() }]
        : []),
    ],
  };
}
