import { Plus, Search } from 'lucide-react'

import { InputGroup } from '@/shared/components/custom/InputGroup/InputGroup'
import { Button, Headline } from '@/shared/components/ui'

import { pagesLayoutTokens } from './layout.tokens'
import type { PageLayoutProps } from './layout.type'

export const PagesLayout = ({
  title,
  description,
  search,
  filters,
  actionLabel,
  bare,
  onAction,
  extraActions,
  pagination,
  dialog,
  children,
}: PageLayoutProps) => {
  return (
    <section className={pagesLayoutTokens.root}>
      <div className={pagesLayoutTokens.header}>
        <div className={pagesLayoutTokens.titleWrap}>
          <Headline variant="h2" className={pagesLayoutTokens.title}>
            {title}
          </Headline>
          {description && (
            <p className={pagesLayoutTokens.description}>{description}</p>
          )}
        </div>
        <div className={pagesLayoutTokens.actions}>
          {extraActions}
          {actionLabel && onAction && (
            <Button
              className={pagesLayoutTokens.actionButton}
              onClick={onAction}
            >
              <Plus />
              {actionLabel}
            </Button>
          )}
        </div>
      </div>

      {(search || filters) && (
        <div className={pagesLayoutTokens.toolbar}>
          <div className={pagesLayoutTokens.toolbarLeft}>
            {search && (
              <div className={pagesLayoutTokens.search}>
                <Search className={pagesLayoutTokens.searchIcon} />
                <InputGroup
                  value={search.value}
                  onChange={(e) => search.onChange(e.target.value)}
                  placeholder={search.placeholder ?? 'Qidirish...'}
                  className={pagesLayoutTokens.searchInput}
                  status="default"
                />
              </div>
            )}
            {filters && (
              <div className={pagesLayoutTokens.filters}>{filters}</div>
            )}
          </div>
        </div>
      )}

      <div className={bare ? pagesLayoutTokens.bare : pagesLayoutTokens.table}>
        {children}
      </div>
      {pagination && (
        <div className={pagesLayoutTokens.pagination}>{pagination}</div>
      )}
      {dialog}
    </section>
  )
}
