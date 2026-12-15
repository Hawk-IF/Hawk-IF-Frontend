import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationEllipsis,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@web/shared/components/ui/pagination";

type ListingPaginationProps = {
  offset: number;
  limit: number;
  total: number;
  onPageChange: (page: number) => void;
};

export default function ListingPagination({
  offset,
  limit,
  total,
  onPageChange,
}: ListingPaginationProps) {
  const currentPage = Math.floor(offset / limit) + 1;
  const totalPages = Math.ceil(total / limit);

  if (totalPages <= 1) return null;

  const siblingCount = 1;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  const visiblePages = pages.filter(
    (page) =>
      page === 1 ||
      page === totalPages ||
      Math.abs(page - currentPage) <= siblingCount,
  );

  const paginationItems: (number | "ellipsis")[] = [];

  visiblePages.forEach((page, index) => {
    const previousPage = visiblePages[index - 1];

    if (previousPage && page - previousPage > 1) {
      paginationItems.push("ellipsis");
    }

    paginationItems.push(page);
  });

  return (
    <Pagination>
      <PaginationContent className="flex gap-5">
        <PaginationItem>
          <PaginationPrevious
            href="#"
            text="Anterior"
            aria-disabled={currentPage === 1}
            className={`
                            text-emerald-900 hover:scale-101 ${
                              currentPage === 1 &&
                              "pointer-events-none opacity-50 text-black!"
                            }
                        `}
            onClick={(event) => {
              event.preventDefault();
              onPageChange(currentPage - 1);
            }}
          />
        </PaginationItem>

        <div className="flex gap-3">
          {paginationItems.map((item, index) => (
            <PaginationItem key={`${item}-${index}`}>
              {item === "ellipsis" ? (
                <PaginationEllipsis />
              ) : (
                <PaginationLink
                  isActive={item === currentPage}
                  aria-label={`Página ${item}`}
                  onClick={() => onPageChange(item)}
                  className="
                                        cursor-pointer
                                        data-[active=true]:bg-emerald-700
                                        data-[active=true]:text-white
                                        data-[active=true]:hover:bg-emerald-800
                                        data-[active=true]:border-emerald-700
                                        text-emerald-1000
                                        hover:bg-slate-100
                                        hover:border-slate-200
                                        transition-colors
                                    "
                >
                  {item}
                </PaginationLink>
              )}
            </PaginationItem>
          ))}
        </div>

        <PaginationItem>
          <PaginationNext
            href="#"
            text="Próxima"
            aria-disabled={currentPage === totalPages}
            className={`
                            text-emerald-900 hover:scale-101 ${
                              currentPage === totalPages &&
                              "pointer-events-none opacity-50 text-black!"
                            }
                        `}
            onClick={(event) => {
              event.preventDefault();
              onPageChange(currentPage + 1);
            }}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
