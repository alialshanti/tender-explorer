import type { MouseEvent } from "react";
import { useFormatter, useTranslations } from "next-intl";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

type TenderPaginationProps = {
  page: number;
  totalPages: number;
  getPageHref: (page: number) => string;
  onPageChange: (page: number) => void;
};

export function TenderPagination({
  page,
  totalPages,
  getPageHref,
  onPageChange,
}: TenderPaginationProps) {
  const t = useTranslations("Pagination");
  const format = useFormatter();

  if (totalPages <= 1) {
    return null;
  }

  // Keep the real href for accessibility and new-tab links, but navigate client-side on click.
  function linkProps(target: number) {
    return {
      href: getPageHref(target),
      onClick: (event: MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        onPageChange(target);
      },
    };
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <Pagination>
      <PaginationContent>
        {page > 1 && (
          <PaginationItem>
            <PaginationPrevious text={t("previous")} {...linkProps(page - 1)} />
          </PaginationItem>
        )}

        {pages.map((pageNumber) => (
          <PaginationItem key={pageNumber}>
            <PaginationLink isActive={pageNumber === page} {...linkProps(pageNumber)}>
              {format.number(pageNumber)}
            </PaginationLink>
          </PaginationItem>
        ))}

        {page < totalPages && (
          <PaginationItem>
            <PaginationNext text={t("next")} {...linkProps(page + 1)} />
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  );
}
