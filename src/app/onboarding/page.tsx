import type { Metadata } from "next";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { getOnboardingPhases } from "@/lib/wiki-data";
import { OnboardingTracker } from "@/app/_components/onboarding-tracker";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();
  return generatePageSeo({
    title: dict.wiki.onboardingTitle,
    description: dict.wiki.onboardingDesc,
    locale,
    pathname: "/onboarding",
  });
}

export default async function OnboardingPage() {
  const { dict } = await getCurrentDictionary();
  const phases = getOnboardingPhases();

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:py-12">
      <header className="border-b border-border pb-6">
        <p className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
          Persiapan Cabang Baru
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {dict.wiki.onboardingTitle}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {dict.wiki.onboardingDesc}
        </p>
      </header>

      <div className="mt-8">
        <OnboardingTracker phases={phases} />
      </div>
    </main>
  );
}
