import { useTranslations } from "next-intl";
import { TenderList } from "@/features/tenders/components/tender-list";

export default function TendersPage() {
  const t = useTranslations("TendersPage");

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">{t("title")}</h1>
      <TenderList />
    </div>
  );
}