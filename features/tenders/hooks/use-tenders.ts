import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchTenders } from "../api";

export function useTenders(params: Record<string, string>, enabled = true) {
  return useQuery({
    queryKey: ["tenders", params],
    queryFn: () => fetchTenders(params),
    placeholderData: keepPreviousData,
    enabled,
  });
}
