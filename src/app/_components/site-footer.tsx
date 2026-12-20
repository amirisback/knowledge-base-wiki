import Link from "next/link";

interface SiteFooterProps {
  copyright: string;
  tagline: string;
}

export function SiteFooter({ copyright, tagline }: SiteFooterProps) {
  return (
    <footer className="no-print mt-auto border-t border-border bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="text-sm font-semibold text-foreground">
            Panduan Mitra KopiKini
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{tagline}</p>
          <p className="mt-2 text-xs text-muted-foreground">{copyright}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <Link
            href="/panduan"
            className="transition-colors hover:text-primary"
          >
            Panduan &amp; SOP
          </Link>
          <Link href="/faq" className="transition-colors hover:text-primary">
            FAQ
          </Link>
          <Link
            href="/onboarding"
            className="transition-colors hover:text-primary"
          >
            Onboarding
          </Link>
          <Link
            href="/bantuan"
            className="transition-colors hover:text-primary"
          >
            Bantuan CS
          </Link>
        </div>
      </div>
    </footer>
  );
}
