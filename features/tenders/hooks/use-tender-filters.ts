import { useSearchParams } from "next/navigation";
import { usePathname, useRouter } from "@/i18n/navigation";

export function useTenderFilters() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const filters = {
    q: searchParams.get("q") ?? "",
    category: searchParams.get("category") ?? "",
    status: searchParams.get("status") ?? "",
    region: searchParams.get("region") ?? "",
    sort: searchParams.get("sort") ?? "deadline_asc",
  };

  function setFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    if (key !== "page") {
      params.delete("page");
    }

    router.replace(`${pathname}?${params}`, { scroll: false });
  }

  function getPageHref(page: number) {
    const params = new URLSearchParams(searchParams);

    if (page === 1) {
      params.delete("page");
    } else {
      params.set("page", String(page));
    }

    return `?${params}`;
  }

  return { searchParams, filters, setFilter, getPageHref };
}