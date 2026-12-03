import { cn } from '@/shared/utils'

export const ViewSwitch = ({
  value,
  onChange,
}: {
  value: 'table' | 'kanban'
  onChange: (v: 'table' | 'kanban') => void
}) => (
  <div
    className="inline-flex rounded-md border bg-white p-0.5"
    role="group"
    aria-label="Ko'rinish"
  >
    {(
      [
        ['table', 'Jadval'],
        ['kanban', 'Kanban'],
      ] as const
    ).map(([key, label]) => (
      <button
        key={key}
        type="button"
        aria-pressed={value === key}
        onClick={() => onChange(key)}
        className={cn(
          'rounded px-3 py-1 text-sm',
          value === key ? 'bg-green-50 text-white' : 'text-dark-40',
        )}
      >
        {label}
      </button>
    ))}
  </div>
)
