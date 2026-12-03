import { useState } from 'react'

import { InputGroup } from '@/shared/components/custom'
import { Button, Typography } from '@/shared/components/ui'
import { generatePassword } from '@/shared/utils/generatePassword'

type PasswordFieldProps = {
  field: {
    name: string
    value: string
    onChange: (value: string) => void
    onBlur: () => void
    ref: React.Ref<HTMLInputElement>
  }
  error?: string
}

export const PasswordField = ({ field, error }: PasswordFieldProps) => {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(field.value)
      setCopied(true)
      setCopyError(false)

      setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopyError(true)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <InputGroup
        {...field}
        id="password"
        label="Vaqtinchalik parol *"
        placeholder="Kamida 8 ta belgi"
        status={error ? 'error' : 'default'}
        message={error}
        onChange={(event) => field.onChange(event.target.value)}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => field.onChange(generatePassword())}
        >
          Generatsiya qilish
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={!field.value}
          onClick={copy}
        >
          {copied ? 'Nusxalandi' : 'Nusxalash'}
        </Button>
      </div>
      <Typography className="text-xs text-dark-40">
        Parolni foydalanuvchiga o'zingiz yetkazasiz. U birinchi kirishda parolni
        almashtirishi shart.
      </Typography>
      {copyError && (
        <Typography className="text-xs text-destructive">
          Parolni nusxalash amalga oshmadi.
        </Typography>
      )}
    </div>
  )
}
