import { useTranslations } from "next-intl";

export default function TendersPage() {
  const t = useTranslations("TendersPage");
  return <h1 className="text-2xl font-semibold">{t("title")}</h1>;
}