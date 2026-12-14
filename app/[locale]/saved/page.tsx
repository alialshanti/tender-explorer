import { useTranslations } from "next-intl";
import { Suspense } from "react";
import { SavedTenderList } from "@/features/tenders/components/saved-tender-list";
import { TenderListSkeleton } from "@/features/tenders/components/tender-list-skeleton";

export default function SavedPage() {
  const t = useTranslations("SavedPage");

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">{t("title")}</h1>
      <Suspense fallback={<TenderListSkeleton />}>
        <SavedTenderList />
      </Suspense>
    </div>
  );
}
