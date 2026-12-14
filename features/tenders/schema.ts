import { z } from "zod";
import { routing } from "@/i18n/routing";
import { CATEGORIES, REGIONS, SORT_ORDERS, STATUSES } from "./constants";

const localizedTextSchema = z.object({
  ar: z.string().min(1),
  en: z.string().min(1),
});

export const tenderSchema = z.object({
  id: z.string().min(1),
  title: localizedTextSchema,
  agency: localizedTextSchema,
  category: z.enum(CATEGORIES),
  region: z.enum(REGIONS),
  status: z.enum(STATUSES),
  publishedAt: z.iso.date(),
  deadline: z.iso.date(),
  estimatedValue: z.number().nonnegative(),
  currency: z.string().length(3),
  description: localizedTextSchema,
});

export const tendersSchema = z.array(tenderSchema);

export type Tender = z.infer<typeof tenderSchema>;
export type TenderCategory = Tender["category"];
export type TenderStatus = Tender["status"];
export type TenderRegion = Tender["region"];



export const tenderQuerySchema = z.object({
  locale: z.enum(routing.locales).catch(routing.defaultLocale),
  q: z.string().trim().max(100).catch(""),
  category: z.enum(CATEGORIES).optional().catch(undefined),
  status: z.enum(STATUSES).optional().catch(undefined),
  region: z.enum(REGIONS).optional().catch(undefined),
  sort: z.enum(SORT_ORDERS).catch("deadline_asc"),
  page: z.coerce.number().int().min(1).catch(1),
  ids: z
    .string()
    .transform((value) => value.split(",").filter(Boolean))
    .optional()
    .catch(undefined),
});

export type TenderQuery = z.infer<typeof tenderQuerySchema>;
export type SortOrder = TenderQuery["sort"];