"use client";

import { useFormatter, useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { useSavedTenders } from "@/features/tenders/saved-tenders-context";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { LocaleSwitch } from "./locale-switch";

export function SiteHeader() {
  const t = useTranslations("Header");
  const pathname = usePathname();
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

          <LocaleSwitch />
        </nav>
      </div>
    </header>
  );
}