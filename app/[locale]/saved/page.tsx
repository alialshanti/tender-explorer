import { useTranslations } from "next-intl";

export default function SavedPage() {
  const t = useTranslations("SavedPage");
  return <h1 className="text-2xl font-semibold">{t("title")}</h1>;
}