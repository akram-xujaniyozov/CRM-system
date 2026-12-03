export type DetailLayoutProps = {
  title: string
  subtitle?: string
  badge?: React.ReactNode
  onBack: () => void
  actions?: React.ReactNode
  info: React.ReactNode
  children?: React.ReactNode
  dialog?: React.ReactNode
}
