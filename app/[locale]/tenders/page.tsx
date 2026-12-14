import { useTranslations } from "next-intl";
import { Suspense } from "react";
import { CategoryChart } from "@/features/tenders/components/category-chart";
import { TenderFilters } from "@/features/tenders/components/tender-filters";
import { TenderList } from "@/features/tenders/components/tender-list";
import { TenderListSkeleton } from "@/features/tenders/components/tender-list-skeleton";

export default function TendersPage() {
  const t = useTranslations("TendersPage");

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">{t("title")}</h1>
      <Suspense fallback={<TenderListSkeleton />}>
        <TenderFilters />
        <CategoryChart />
        <TenderList />
      </Suspense>
    </div>
  );
}