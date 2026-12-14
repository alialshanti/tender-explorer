"use client";

import { useLocale, useTranslations } from "next-intl";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import type { Locale } from "@/i18n/routing";
import { useTenderFilters } from "../hooks/use-tender-filters";
import { useTenders } from "../hooks/use-tenders";
import { useSavedTenders } from "../saved-tenders-context";
import { TenderCardList } from "./tender-card-list";
import { TenderListSkeleton } from "./tender-list-skeleton";
import { TenderPagination } from "./tender-pagination";

export function SavedTenderList() {
  const t = useTranslations("SavedPage");
  const locale = useLocale() as Locale;
  const { savedIds, isReady } = useSavedTenders();
  const { searchParams, setFilter, getPageHref } = useTenderFilters();
  const { data, isPending, isError, refetch } = useTenders(
    { locale, ids: savedIds.join(","), page: searchParams.get("page") ?? "1" },
    isReady && savedIds.length > 0,
  );

  function handlePageChange(page: number) {
    setFilter("page", page === 1 ? "" : String(page));
    window.scrollTo({ top: 0 });
  }

  if (!isReady) {
    return <TenderListSkeleton />;
  }

  if (savedIds.length === 0) {
    return <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />;
  }

  if (isPending) {
    return <TenderListSkeleton />;
  }

  if (isError) {
    return <ErrorState message={t("error")} onRetry={() => refetch()} />;
  }

  return (
    <div className="space-y-4">
      <TenderCardList tenders={data.items} />

      <TenderPagination
        page={data.page}
        totalPages={data.totalPages}
        getPageHref={getPageHref}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
