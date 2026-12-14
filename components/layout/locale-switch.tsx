"use client";

import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Suspense } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

function LocaleSwitchLink({ query }: { query?: Record<string, string> }) {
  const t = useTranslations("Header");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <Link
      href={{ pathname, query }}
      locale={locale === "ar" ? "en" : "ar"}
      className={cn(
        buttonVariants({ variant: "outline", size: "sm" }),
        "border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground",
      )}
    >
      {t("switchLanguage")}
    </Link>
  );
}

function LocaleSwitchWithQuery() {
  const searchParams = useSearchParams();
  return <LocaleSwitchLink query={Object.fromEntries(searchParams)} />;
}

// useSearchParams needs a Suspense boundary for static pages. The fallback is the same link
// without the query, so it has the same size and still works before hydration.
export function LocaleSwitch() {
  return (
    <Suspense fallback={<LocaleSwitchLink />}>
      <LocaleSwitchWithQuery />
    </Suspense>
  );
}
