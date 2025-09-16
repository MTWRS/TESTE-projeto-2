export const PAGINATION_PAGE_SIZE_OPTIONS = [5, 10, 15, 25, 50]
export const PAGINATION_PAGE_PARAM_NAME = "page"
export const PAGINATION_PER_PAGE_PARAM_NAME = "per_page"

export function getPageOptionsByCurrentPage(current: number, allPages: number[]) {
  const pagesToShow = 9
  const middle = Math.ceil(pagesToShow / 2)
  const numPages = allPages.length

  if(numPages < pagesToShow) return allPages

  if(current < middle) return allPages.slice(0, pagesToShow)

  const start = (current > (numPages - middle)) ? // current is in the end ?
    numPages - pagesToShow // the last numbers
    : current - middle // just the previous numbers
  const end = current + middle

  //console.log({middle, numPages, start, end})

  return allPages.slice(start, end)
}

export function getLinesLabel(rows: number, label: string | ((rows: number) => string)) {
  if(typeof label === "string")
    return label + rows

  return label(rows)
}

export function getPageLink(page: number, perPage?: number): `?page=${number}` | `?page=${number}&per_page=${number}` {
  if(perPage) return `?page=${page}&per_page=${perPage}` as const
  return `?page=${page}` as const
}

export function getPaginationHref(page: number): string | undefined
export function getPaginationHref(page: number, isDisabled: boolean): string | undefined
export function getPaginationHref(page: number, perPage: number): string | undefined
export function getPaginationHref(page: number, perPage: number, isDisabled: boolean): string | undefined
export function getPaginationHref(page: number, perPage: number, initialPerPage: number): string | undefined
export function getPaginationHref(page: number, perPage: number, initialPerPage: number, isDisabled: boolean): string | undefined
export function getPaginationHref(page: number, perPageOrDisabled?: number | boolean, initialPerPageOrDisabled?: number | boolean, isDisabled?: boolean): string | undefined {
  if(
    isDisabled || typeof perPageOrDisabled === 'boolean' && perPageOrDisabled
    || typeof initialPerPageOrDisabled === 'boolean' && initialPerPageOrDisabled
  ) {
    return undefined
  }

  const initialPageSize = typeof initialPerPageOrDisabled === 'number' ? initialPerPageOrDisabled : undefined
  const perPage = typeof perPageOrDisabled === 'number' && perPageOrDisabled !== initialPageSize ? perPageOrDisabled : undefined
  return getPageLink(page, perPage)
}