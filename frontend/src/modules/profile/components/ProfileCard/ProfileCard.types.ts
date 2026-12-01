/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

export type ProfileCardProps = {
  fullName: string | undefined | null
  role: string | undefined | null
  department: string | undefined | null
  position: string | undefined | null
  phone: string | undefined | null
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
