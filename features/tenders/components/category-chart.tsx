"use client";

import { Bar, BarChart, LabelList, XAxis, YAxis } from "recharts";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Skeleton } from "@/components/ui/skeleton";
import type { Locale } from "@/i18n/routing";
import { CATEGORIES } from "../constants";
import { useTenderFilters } from "../hooks/use-tender-filters";
import { useTenders } from "../hooks/use-tenders";

const chartConfig = {
  count: { color: "var(--chart-1)" },
} satisfies ChartConfig;

export function CategoryChart() {
  const t = useTranslations();
  const format = useFormatter();
  const locale = useLocale() as Locale;
  const { searchParams } = useTenderFilters();
  // Same params as TenderList, so React Query shares the cached request instead of fetching twice.
  const { data, isPending, isError } = useTenders({
    ...Object.fromEntries(searchParams),
    locale,
  });

  // Recharts does not mirror for RTL, so the axes are flipped by hand.
  const isRtl = locale === "ar";

  if (isError || (data && data.total === 0)) {
    return null;
  }

  const chartData = CATEGORIES.map((key) => ({
    category: key,
    label: t(`Category.${key}`),
    count: data?.categoryCounts[key] ?? 0,
  }));

  return (
    <Card className="rounded-md">
      <CardHeader>
        <CardTitle className="font-semibold">{t("CategoryChart.title")}</CardTitle>
      </CardHeader>
      <CardContent>
        {isPending ? (
          <Skeleton className="h-64 w-full" />
        ) : (
          // SVG text-anchor follows the page direction, which breaks Recharts' label positions in RTL.
          // Keeping the SVG itself LTR lets the flipped axes below do the mirroring.
          <ChartContainer
            config={chartConfig}
            className="aspect-auto h-64 w-full [&_svg]:[direction:ltr]"
          >
            <BarChart
              data={chartData}
              layout="vertical"
              margin={isRtl ? { left: 32 } : { right: 32 }}
            >
              <XAxis type="number" dataKey="count" reversed={isRtl} hide />
              <YAxis
                type="category"
                dataKey="label"
                orientation={isRtl ? "right" : "left"}
                width="auto"
                tickLine={false}
                axisLine={false}
              />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    hideIndicator
                    formatter={(value) => format.number(Number(value))}
                  />
                }
              />
              <Bar dataKey="count" fill="var(--color-count)" radius={4}>
                <LabelList
                  dataKey="count"
                  position="right"
                  className="fill-foreground"
                  formatter={(value: unknown) => format.number(Number(value))}
                />
              </Bar>
            </BarChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
}
