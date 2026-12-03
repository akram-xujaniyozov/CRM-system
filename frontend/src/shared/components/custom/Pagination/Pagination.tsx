import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import React from 'react'

import { PaginationTokens as tokens } from '@/shared/components/custom/Pagination'
import { Button } from '@/shared/components/ui'
import { cn } from '@/shared/utils'

import type { ArrowButtonProps, PaginationProps } from './Pagination.types'
import { ELLIPSIS, getPaginationData } from './Pagination.utils'

const ArrowButton = ({ direction, disabled, onClick }: ArrowButtonProps) => {
  const Icon = direction === 'prev' ? ChevronLeftIcon : ChevronRightIcon

  return (
    <Button
      disabled={disabled}
      aria-label={direction === 'prev' ? 'Oldingi sahifa' : 'Keyingi sahifa'}
      onClick={onClick}
      className={cn(
        tokens.arrowButton.base,
        disabled
          ? tokens.arrowButton.disabled
          : [
              tokens.arrowButton.hover,
              tokens.arrowButton.pressed,
              tokens.arrowButton.focus,
            ],
      )}
    >
      <Icon
        size={28}
        className={
          disabled ? tokens.arrowButton.iconDisabled : tokens.arrowButton.icon
        }
      />
    </Button>
  )
}

export const Pagination = ({
  currentPageIndex,
  totalPages,
  totalItems,
  limit,
  onPageChange,
  className,
}: PaginationProps) => {
  const {
    currentPage,
    start,
    end,
    pageRange,
    isPreviousDisabled,
    isNextDisabled,
  } = React.useMemo(
    () => getPaginationData(currentPageIndex, totalPages, totalItems, limit),
    [currentPageIndex, totalPages, totalItems, limit],
  )

  React.useEffect(() => {
    if (totalPages > 0 && currentPageIndex !== currentPage) {
      onPageChange(currentPage)
    }
  }, [totalPages, currentPageIndex, currentPage, onPageChange])

  if (totalPages <= 1) return null

  return (
    <div className={cn(tokens.wrapper, className)}>
      <nav className={tokens.nav.base} aria-label="Sahifalash">
        <ArrowButton
          direction="prev"
          disabled={isPreviousDisabled}
          onClick={() => onPageChange(currentPage - 1)}
        />

        <span className={tokens.nav.summary} aria-hidden="true">
          {currentPage} / {totalPages}
        </span>

        <div className={tokens.nav.pageBtnWrapper}>
          {pageRange.map((page, index) => {
            if (page === ELLIPSIS) {
              return (
                <span
                  key={`ellipsis-${index}`}
                  className={tokens.pageButton.ellipsis}
                  aria-hidden="true"
                >
                  …
                </span>
              )
            }

            const isActive = page === currentPage

            return (
              <Button
                key={page}
                disabled={isActive}
                onClick={() => onPageChange(page)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={`${page}-sahifa`}
                className={cn(
                  tokens.pageButton.base,
                  !isActive && [
                    tokens.pageButton.hover,
                    tokens.pageButton.pressed,
                    tokens.pageButton.focus,
                  ],
                  isActive && tokens.pageButton.active,
                )}
              >
                {page}
              </Button>
            )
          })}
        </div>

        <ArrowButton
          direction="next"
          disabled={isNextDisabled}
          onClick={() => onPageChange(currentPage + 1)}
        />
      </nav>

      <div className={tokens.countWrapper.base} aria-live="polite">
        <p className={tokens.countWrapper.text}>Ko‘rsatilgan:</p>
        <span className={tokens.countWrapper.current}>
          {start} - {end} / {totalItems}
        </span>
      </div>
    </div>
  )
}
