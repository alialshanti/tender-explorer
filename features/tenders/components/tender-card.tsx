import { Bookmark, BookmarkCheck } from "lucide-react";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import type { Locale } from "@/i18n/routing";
import { useSavedTenders } from "../saved-tenders-context";
import type { Tender, TenderStatus } from "../schema";

// Used for both the color strip and the status badge.
const statusColors: Record<TenderStatus, string> = {
  open: "bg-status-open text-white",
  closing_soon: "bg-status-closing-soon text-white",
  closed: "bg-status-closed text-foreground",
  awarded: "bg-status-awarded text-white",
};

export function TenderCard({ tender }: { tender: Tender }) {
  const t = useTranslations();
  const format = useFormatter();
  const locale = useLocale() as Locale;
  const { isSaved, toggleSaved } = useSavedTenders();

  const saved = isSaved(tender.id);
  const deadline = new Date(tender.deadline);
  const isActive = tender.status === "open" || tender.status === "closing_soon";

  return (
    <Card className="flex-row gap-0 rounded-md py-0">
      <div className={`w-1 shrink-0 ${statusColors[tender.status]}`} />

      <div className="flex w-20 shrink-0 flex-col items-center justify-center border-e border-dashed px-2 py-3 text-center">
        <span className="text-2xl font-semibold leading-none">
          {format.dateTime(deadline, { day: "numeric" })}
        </span>
        <span className="mt-1 text-xs text-muted-foreground">
          {format.dateTime(deadline, { month: "short", year: "numeric" })}
        </span>
      </div>

      <CardContent className="min-w-0 flex-1 py-4">
        <div className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            <CardTitle className="font-semibold">{tender.title[locale]}</CardTitle>
            <CardDescription>{tender.agency[locale]}</CardDescription>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="-me-2 -mt-1 cursor-pointer"
            onClick={() => toggleSaved(tender.id)}
          >
            {saved ? <BookmarkCheck className="text-highlight" /> : <Bookmark />}
          </Button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <Badge className={statusColors[tender.status]}>{t(`Status.${tender.status}`)}</Badge>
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
      </CardContent>
    </Card>
  );
}
