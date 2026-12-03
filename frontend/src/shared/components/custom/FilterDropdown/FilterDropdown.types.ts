export type Option = { label: string; value: string }

export type FilterDropdownProps = {
  options: readonly Option[]
  value: string
  onChange: (value: string) => void
}
