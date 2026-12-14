export const CATEGORIES = [
  "it",
  "construction",
  "healthcare",
  "consulting",
  "maintenance",
  "supplies",
] as const;

export const STATUSES = ["open", "closing_soon", "closed", "awarded"] as const;

export const REGIONS = ["riyadh", "makkah", "eastern", "madinah", "qassim", "asir"] as const;

export const PAGE_SIZE = 10;
export const SORT_ORDERS = ["deadline_asc", "deadline_desc"] as const;