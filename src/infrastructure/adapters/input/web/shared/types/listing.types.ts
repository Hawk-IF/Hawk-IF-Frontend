import type { PaginationParams } from "@/src/application/ports/shared/Pagination";

export type ListingParams<TFilters> = TFilters & PaginationParams;
