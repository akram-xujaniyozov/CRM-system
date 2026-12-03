import { Button } from '@/shared/components/ui'

import { Dropdown } from '../Dropdown'
import type { FilterDropdownProps } from './FilterDropdown.types'

export const FilterDropdown = ({
  options,
  value,
  onChange,
}: FilterDropdownProps) => (
  <Dropdown
    trigger={
      <Button variant="outline">
        {(options.find((o) => o.value === value) ?? options[0]).label}
      </Button>
    }
    groups={[
      {
        items: options.map((o) => ({
          label: o.label,
          onClick: () => onChange(o.value),
        })),
      },
    ]}
  />
)
