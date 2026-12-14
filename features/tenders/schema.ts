import { z } from "zod";
import { CATEGORIES, REGIONS, STATUSES } from "./constants";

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