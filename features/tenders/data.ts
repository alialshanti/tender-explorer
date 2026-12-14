import rawTenders from "@/data/tenders.json";
import { type Tender, tendersSchema } from "./schema";

let cachedTenders: Tender[] | null = null;

export function getTenders(): Tender[] {
  cachedTenders ??= tendersSchema.parse(rawTenders);
  return cachedTenders;
}