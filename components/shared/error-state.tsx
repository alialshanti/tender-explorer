import { TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

type ErrorStateProps = {
  message: string;
  onRetry: () => void;
};

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  const t = useTranslations("Common");

  return (
    <div className="flex flex-col items-center rounded-md border border-destructive/30 bg-card px-4 py-12 text-center">
      <TriangleAlert className="mb-3 size-8 text-destructive" />
      <p className="mb-4 font-semibold">{message}</p>
      <Button onClick={onRetry}>{t("retry")}</Button>
    </div>
  );
}