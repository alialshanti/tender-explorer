import { CATEGORIES, PAGE_SIZE } from "./constants";
import type { SortOrder, Tender, TenderCategory, TenderQuery } from "./schema";

export type CategoryCounts = Record<TenderCategory, number>;

export type TendersResponse = {
  items: Tender[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  categoryCounts: CategoryCounts;
};

export function filterTenders(tenders: Tender[], query: TenderQuery): Tender[] {
  const { locale, q, category, status, region, ids } = query;
  const searchTerm = q.toLocaleLowerCase(locale);

  return tenders.filter(
    (tender) =>
      (!category || tender.category === category) &&
      (!status || tender.status === status) &&
      (!region || tender.region === region) &&
      (!ids || ids.includes(tender.id)) &&
      (!searchTerm || tender.title[locale].toLocaleLowerCase(locale).includes(searchTerm)),
  );
}

export function sortTenders(tenders: Tender[], sort: SortOrder): Tender[] {
  const direction = sort === "deadline_asc" ? 1 : -1;

  return [...tenders].sort(
    (a, b) => direction * a.deadline.localeCompare(b.deadline) || a.id.localeCompare(b.id),
  );
}

export function countByCategory(tenders: Tender[]): CategoryCounts {
  const counts = Object.fromEntries(CATEGORIES.map((category) => [category, 0])) as CategoryCounts;

  for (const tender of tenders) {
    counts[tender.category] += 1;
  }

  return counts;
}

export function queryTenders(tenders: Tender[], query: TenderQuery): TendersResponse {
  const filtered = filterTenders(tenders, query);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(query.page, totalPages);
  const start = (page - 1) * PAGE_SIZE;

  return {
    items: sortTenders(filtered, query.sort).slice(start, start + PAGE_SIZE),
    total: filtered.length,
    page,
    pageSize: PAGE_SIZE,
    totalPages,
    categoryCounts: countByCategory(filtered),
  };
}