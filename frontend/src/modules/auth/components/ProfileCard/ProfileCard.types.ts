export type ProfileCardProps = {
  fullName: string | undefined | null
  role: string | undefined | null
  email: string | undefined | null
  isActive?: boolean
  department?: string | undefined | null
  position?: string | undefined | null
  onChangePassword?: () => void
}

export type ProfileCardTokens = {
  root: string
  header: string
  avatar: string
  avatarFallback: string
  headerInfo: string
  name: string
  role: string
  fields: string
  button: string
}
