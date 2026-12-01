/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import { NavLink, useSearchParams } from 'react-router-dom'
import { cn } from '@/shared/utils'

type NavButtonProps = {
  title: string
  path: string
  icon: React.ReactNode
  isCollapse?: boolean
}

export const NavButton = ({
  title,
  path,
  icon,
  isCollapse = false,
}: NavButtonProps) => {
  const [searchParams] = useSearchParams()
  return (
    <NavLink
      to={{
        pathname: path,
        search: searchParams.toString(),
      }}
    >
      {({ isActive }) => (
        <div
          className={cn(
            'flex items-center gap-2 rounded-md px-3 py-2 font-noto text-base font-medium transition-colors hover:bg-green-40 hover:text-neutral-10 dark:hover:bg-dark-10 dark:hover:text-dark-90',
            isActive
              ? 'bg-green-50 text-neutral-10 dark:bg-dark-30 dark:text-dark-90'
              : 'text-neutral-70 dark:text-dark-70',
            isCollapse && 'justify-center'
          )}
        >
          {icon}
          {!isCollapse && <span>{title}</span>}
        </div>
      )}
    </NavLink>
  )
}
