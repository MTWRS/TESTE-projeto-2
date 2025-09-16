import { useSearchParams } from "react-router"
import { useCallback, useEffect, useState } from "react"
import { PAGINATION_PAGE_PARAM_NAME, PAGINATION_PER_PAGE_PARAM_NAME } from "@/lib/pagination"
import { PaginationState, TableOptions } from "@tanstack/react-table"

type GetPaginationChangeCallback<T> = () => Required<Pick<TableOptions<T>, "onPaginationChange">>

/** @param defaultPerPage @default 5 */
export function useReactTableVirtualPagination<T = unknown>(defaultPerPage = 5) {
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: defaultPerPage })
  const [searchParams] = useSearchParams()

  const getPaginationSearchParams = useCallback((page: number, perPage?: number) => {
    if(isNaN(page)) throw new Error("Page is not a number!")

    const pageParam = PAGINATION_PAGE_PARAM_NAME
    const perPageParam = PAGINATION_PER_PAGE_PARAM_NAME

    if(perPage && !isNaN(perPage) && (perPage !== defaultPerPage)) {
      searchParams.set(perPageParam, String(perPage))
    } else {
      searchParams.delete(perPageParam)
    }

    searchParams.set(pageParam, String(page))
    //else searchParams.delete(pageParam)

    searchParams.sort()

    return '?' + searchParams.toString()
  }, [searchParams, defaultPerPage])

  useEffect(() => {
    const pageParam = searchParams.get(PAGINATION_PAGE_PARAM_NAME) || '0'
    const actualPageIndex = parseInt(pageParam)

    const perPageParam = searchParams.get(PAGINATION_PER_PAGE_PARAM_NAME) || defaultPerPage.toString()
    const actualPageSize = parseInt(perPageParam)

    const pageIndex = isNaN(actualPageIndex) ? 0 : actualPageIndex
    const pageSize = isNaN(actualPageSize) ? defaultPerPage : actualPageSize

    setPagination({ pageIndex, pageSize })

  }, [searchParams, defaultPerPage])

  const getOnPaginationChange = useCallback<GetPaginationChangeCallback<T>>(() => ({
      onPaginationChange: setPagination
    }), [])


  return {
    pagination,
    getPaginationSearchParams,
    getOnPaginationChange,
  }
}