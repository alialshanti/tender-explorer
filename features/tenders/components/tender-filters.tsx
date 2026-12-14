"use client";

import { useTranslations } from "next-intl";
import { CATEGORIES, REGIONS, SORT_ORDERS, STATUSES } from "../constants";
import { useTenderFilters } from "../hooks/use-tender-filters";
import { FilterSelect } from "./filter-select";
import { SearchInput } from "./search-input";

export function TenderFilters() {
  const t = useTranslations();
  const { filters, setFilter } = useTenderFilters();

  const allOption = { value: "", label: t("Filters.all") };

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      <SearchInput
        label={t("Filters.search")}
        placeholder={t("Filters.searchPlaceholder")}
        value={filters.q}
        onChange={(value) => setFilter("q", value)}
      />
      <FilterSelect
        label={t("Filters.category")}
        value={filters.category}
        onChange={(value) => setFilter("category", value)}
        options={[
          allOption,
          ...CATEGORIES.map((value) => ({ value, label: t(`Category.${value}`) })),
        ]}
      />
      <FilterSelect
        label={t("Filters.status")}
        value={filters.status}
        onChange={(value) => setFilter("status", value)}
        options={[
          allOption,
          ...STATUSES.map((value) => ({ value, label: t(`Status.${value}`) })),
        ]}
      />
      <FilterSelect
        label={t("Filters.region")}
        value={filters.region}
        onChange={(value) => setFilter("region", value)}
        options={[
          allOption,
          ...REGIONS.map((value) => ({ value, label: t(`Region.${value}`) })),
        ]}
      />
      <FilterSelect
        label={t("Filters.sort")}
        value={filters.sort}
        onChange={(value) => setFilter("sort", value)}
        options={SORT_ORDERS.map((value) => ({ value, label: t(`Filters.${value}`) }))}
      />
    </div>
  );
}