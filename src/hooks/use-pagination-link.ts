import { useSearchParams } from "react-router";
import { useCallback } from "react";
import { PAGINATION_PAGE_PARAM_NAME, PAGINATION_PER_PAGE_PARAM_NAME } from "@/lib/pagination";

export function usePaginationLink(initialPerPage?: number) {
  const [searchParams] = useSearchParams()

  const updateSearchParams = useCallback((page: number, perPage?: number) => {
    if(isNaN(page)) throw new TypeError("Page is not a number!")

    const pageParam = PAGINATION_PAGE_PARAM_NAME
    const perPageParam = PAGINATION_PER_PAGE_PARAM_NAME

    searchParams.set(pageParam, String(page))

    if(perPage && !isNaN(perPage) && (perPage !== initialPerPage)) {
      searchParams.set(perPageParam, String(perPage))
    }

    searchParams.sort()

    return '?' + searchParams.toString()
  }, [searchParams, initialPerPage])

  return updateSearchParams
}