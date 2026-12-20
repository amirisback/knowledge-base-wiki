import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getCurrentLocale, getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo, generateOrganizationJsonLd } from "@/lib/seo";
import { getAllArticles, getAllCategories, getAllFaqs } from "@/lib/wiki-data";
import { ThemeProvider } from "./providers";
import { SiteHeader } from "./_components/site-header";
import { SiteFooter } from "./_components/site-footer";
import { CommandSearchModal } from "./_components/command-search-modal";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();

  return {
    ...generatePageSeo({
      title: dict.metadata.title,
      description: dict.metadata.description,
      locale,
    }),
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: dict.metadata.title,
    },
    formatDetection: {
      telephone: false,
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#166534" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0c0e" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getCurrentLocale();
  const { dict } = await getCurrentDictionary();
  const organizationJsonLd = generateOrganizationJsonLd();

  const categories = getAllCategories();
  const articles = getAllArticles();
  const faqs = getAllFaqs();
  const year = new Date().getFullYear();

  const navItems = [
    { href: "/", label: dict.nav.home },
    { href: "/panduan", label: dict.wiki.navDocs },
    { href: "/faq", label: dict.wiki.navFaq },
    { href: "/onboarding", label: dict.wiki.navOnboarding },
    { href: "/bantuan", label: dict.wiki.navSupport },
  ];

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SiteHeader
            brandShort={dict.wiki.brandShort}
            searchLabel={dict.wiki.searchTrigger}
            navItems={navItems}
          />
          <div className="flex flex-1 flex-col">{children}</div>
          <SiteFooter
            copyright={dict.footer.copyright.replace("{year}", String(year))}
            tagline={dict.footer.madeWith}
          />
          <CommandSearchModal
            categories={categories}
            articles={articles}
            faqs={faqs}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
