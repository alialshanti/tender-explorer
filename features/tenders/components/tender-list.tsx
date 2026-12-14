"use client";

import { useLocale, useTranslations } from "next-intl";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import type { Locale } from "@/i18n/routing";
import { useTenders } from "../hooks/use-tenders";
import { TenderCard } from "./tender-card";
import { TenderListSkeleton } from "./tender-list-skeleton";
import { useTenderFilters } from "../hooks/use-tender-filters";

export function TenderList() {
  const t = useTranslations("TendersPage");
  const locale = useLocale() as Locale;
const { searchParams } = useTenderFilters();
const { data, isPending, isError, refetch } = useTenders({
  ...Object.fromEntries(searchParams),
  locale,
});

  if (isPending) {
    return <TenderListSkeleton />;
  }

  if (isError) {
    return <ErrorState message={t("error")} onRetry={() => refetch()} />;
  }

  if (data.items.length === 0) {
    return <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />;
  }

  return (
    <ul className="space-y-3">
        {data.items.map((tender) => (
        <li key={tender.id}>
            <TenderCard tender={tender} />
        </li>
        ))}
    </ul>
  );
}