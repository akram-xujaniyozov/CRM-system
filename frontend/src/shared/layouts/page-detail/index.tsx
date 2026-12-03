import { ArrowLeft } from 'lucide-react'
import React from 'react'

import { Button, Headline, Typography } from '@/shared/components/ui'

import { pageDetailLayoutTokens } from './layout.tokens'
import type { DetailLayoutProps } from './layout.types'

export const DetailLayout = ({
  title,
  subtitle,
  badge,
  onBack,
  actions,
  info,
  children,
  dialog,
}: DetailLayoutProps) => (
  <section className={pageDetailLayoutTokens.root}>
    <Button className={pageDetailLayoutTokens.back} onClick={onBack}>
      <ArrowLeft />
      Orqaga
    </Button>

    <div className={pageDetailLayoutTokens.header}>
      <div className={pageDetailLayoutTokens.titleWrap}>
        <div className={pageDetailLayoutTokens.titleRow}>
          <Headline variant="h2" className={pageDetailLayoutTokens.title}>
            {title}
          </Headline>
          {badge}
        </div>
        {subtitle && (
          <Typography variant="p" className={pageDetailLayoutTokens.subtitle}>
            {subtitle}
          </Typography>
        )}
      </div>
      {actions && (
        <div className={pageDetailLayoutTokens.actions}>{actions}</div>
      )}
    </div>

    <div className={pageDetailLayoutTokens.body}>
      <aside className={pageDetailLayoutTokens.infoCard}>
        <dl className={pageDetailLayoutTokens.fieldList}>{info}</dl>
      </aside>
      <div className={pageDetailLayoutTokens.content}>{children}</div>
    </div>

    {dialog}
  </section>
)

export const DetailField = ({
  label,
  value,
}: {
  label: string
  value?: React.ReactNode
}) => (
  <div className={pageDetailLayoutTokens.field}>
    <dt className={pageDetailLayoutTokens.fieldLabel}>{label}</dt>
    <dd className={pageDetailLayoutTokens.fieldValue}>{value || '—'}</dd>
  </div>
)

export const DetailSection = ({
  title,
  action,
  children,
}: {
  title: string
  action?: React.ReactNode
  children: React.ReactNode
}) => (
  <div className={pageDetailLayoutTokens.section}>
    <div className={pageDetailLayoutTokens.sectionHeader}>
      <Headline variant="h2" className={pageDetailLayoutTokens.sectionTitle}>
        {title}
      </Headline>
      {action}
    </div>
    <div className={pageDetailLayoutTokens.sectionBody}>{children}</div>
  </div>
)
