import { useFormatter, useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import type { Tender, TenderStatus } from "../schema";

const statusColors: Record<TenderStatus, string> = {
  open: "bg-status-open",
  closing_soon: "bg-status-closing-soon",
  closed: "bg-status-closed",
  awarded: "bg-status-awarded",
};

export function TenderCard({ tender }: { tender: Tender }) {
  const t = useTranslations();
  const format = useFormatter();
  const locale = useLocale() as Locale;

  const deadline = new Date(tender.deadline);
  const isActive = tender.status === "open" || tender.status === "closing_soon";

  return (
    <article className="flex overflow-hidden rounded-md border bg-card">
      <div className={`w-1 shrink-0 ${statusColors[tender.status]}`} />

      <div className="flex w-20 shrink-0 flex-col items-center justify-center border-e border-dashed px-2 py-3 text-center">
        <span className="text-2xl font-semibold leading-none">
          {format.dateTime(deadline, { day: "numeric" })}
        </span>
        <span className="mt-1 text-xs text-muted-foreground">
          {format.dateTime(deadline, { month: "short", year: "numeric" })}
        </span>
      </div>

      <div className="min-w-0 flex-1 p-4">
        <h2 className="font-semibold">{tender.title[locale]}</h2>
        <p className="text-sm text-muted-foreground">{tender.agency[locale]}</p>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span>{t(`Status.${tender.status}`)}</span>
          <span>{t(`Category.${tender.category}`)}</span>
          <span>{t(`Region.${tender.region}`)}</span>
          {isActive && <span className="text-highlight">{format.relativeTime(deadline)}</span>}
          <span className="ms-auto text-sm font-semibold text-foreground tabular-nums">
            {format.number(tender.estimatedValue, {
              style: "currency",
              currency: tender.currency,
              maximumFractionDigits: 0,
            })}
          </span>
        </div>
      </div>
    </article>
  );
}