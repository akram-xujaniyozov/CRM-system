export const ELLIPSIS = '...' as const
export type PageItem = number | typeof ELLIPSIS

const MAX_SLOTS = 7
const EDGE_BLOCK = 5
const DEFAULT_PAGE_SIZE = 10

const range = (from: number, to: number): number[] =>
  Array.from({ length: to - from + 1 }, (_, index) => from + index)

const toInt = (value: number | string): number => {
  const parsed = Math.floor(Number(value))
  return Number.isFinite(parsed) ? parsed : 0
}

export function createPageRange(
  currentPage: number,
  totalPages: number,
): PageItem[] {
  const total = toInt(totalPages)
  if (total < 1) return []

  if (total <= MAX_SLOTS) return range(1, total)

  if (currentPage <= EDGE_BLOCK - 1) {
    return [...range(1, EDGE_BLOCK), ELLIPSIS, total]
  }

  if (currentPage >= total - (EDGE_BLOCK - 2)) {
    return [1, ELLIPSIS, ...range(total - (EDGE_BLOCK - 1), total)]
  }

  return [
    1,
    ELLIPSIS,
    currentPage - 1,
    currentPage,
    currentPage + 1,
    ELLIPSIS,
    total,
  ]
}

export function getPaginationData(
  currentPageIndex: number,
  totalPages: number,
  totalItems: number,
  limit: number | string,
) {
  const pages = Math.max(toInt(totalPages), 0)
  const items = Math.max(toInt(totalItems), 0)
  const pageSize = toInt(limit) > 0 ? toInt(limit) : DEFAULT_PAGE_SIZE

  const hasPages = pages > 0
  const currentPage = hasPages
    ? Math.min(Math.max(toInt(currentPageIndex) || 1, 1), pages)
    : 0

  const start =
    items > 0 && currentPage > 0 ? (currentPage - 1) * pageSize + 1 : 0
  const end = Math.min(currentPage * pageSize, items)

  return {
    currentPage,
    start,
    end,
    pageRange: createPageRange(currentPage, pages),
    isPreviousDisabled: !hasPages || currentPage <= 1,
    isNextDisabled: !hasPages || currentPage >= pages,
  }
}
