"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

export function SiteHeader() {
  const t = useTranslations("Header");
  const locale = useLocale();
  const pathname = usePathname();
  const otherLocale = locale === "ar" ? "en" : "ar";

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
              className={
                pathname === link.href
                  ? "border-b-2 border-highlight pb-1"
                  : "border-b-2 border-transparent pb-1 text-primary-foreground/70"
              }
            >
              {link.label}
            </Link>
          ))}

          <Link
            href={pathname}
            locale={otherLocale}
            className="rounded-sm border border-primary-foreground/30 px-2 py-1 text-xs"
          >
            {t("switchLanguage")}
          </Link>
        </nav>
      </div>
    </header>
  );
}