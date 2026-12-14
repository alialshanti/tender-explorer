import type { TendersResponse } from "./query";

export async function fetchTenders(params: Record<string, string>): Promise<TendersResponse> {
  const searchParams = new URLSearchParams(params);
  const response = await fetch(`/api/tenders?${searchParams}`);

  if (!response.ok) {
    throw new Error("Failed to fetch tenders");
  }

  return response.json();
}