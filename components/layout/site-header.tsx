"use client";

import { useFormatter, useLocale, useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { useSavedTenders } from "@/features/tenders/saved-tenders-context";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const t = useTranslations("Header");
  const locale = useLocale();
  const pathname = usePathname();
  const otherLocale = locale === "ar" ? "en" : "ar";
  const format = useFormatter();
  const { savedIds, isReady } = useSavedTenders();
  const showSavedCount = isReady && savedIds.length > 0;

  const links = [
    { href: "/tenders", label: t("tenders") },
    { href: "/saved", label: t("saved") },
  ];

  return (
    <header className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/tenders" className="text-lg font-semibold">
          {t("brand")}
        </Link>

        <nav className="flex items-center gap-5 text-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-1.5 border-b-2 pb-1",
                pathname === link.href
                  ? "border-highlight"
                  : "border-transparent text-primary-foreground/70",
              )}
            >
              {link.label}
              {link.href === "/saved" && showSavedCount && (
                <Badge variant="secondary">{format.number(savedIds.length)}</Badge>
              )}
            </Link>
          ))}

          <Link
            href={pathname}
            locale={otherLocale}
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground",
            )}
          >
            {t("switchLanguage")}
          </Link>
        </nav>
      </div>
    </header>
  );
}