import { PanelLeftClose, PanelRightClose } from 'lucide-react'
import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom'

import { useLogout, useMe, useChangePassword } from '@/modules/auth/hooks'
import { SidebarGroup, PasswordModal } from '@/shared/components/custom'
import { Button, SidebarProvider } from '@/shared/components/ui'
import { ROUTES, sidebarList } from '@/shared/constants'
import { usePermission } from '@/shared/hooks'

import { mainLayoutTokens } from './layout.tokens'

export const MainLayout = () => {
  const [isCollapse, setIsCollapse] = React.useState(false)
  const navigate = useNavigate()
  const { logout } = useLogout()
  const { user } = useMe()
  const { changePasswordMe } = useChangePassword()

  const toggleSidebar = () => setIsCollapse((prev) => !prev)

  const { hasPermission } = usePermission()
  const filteredItems = sidebarList.filter((item) =>
    hasPermission(item.permission),
  )

  return (
    <React.Fragment>
      <PasswordModal
        open={!!user && user?.mustChangePassword}
        onOpenChange={() => {}}
        preventClose
        closeOnSubmit={false}
        onSubmit={(data) => changePasswordMe(data)}
      />
      <aside className={mainLayoutTokens.root}>
        <SidebarProvider
          className={mainLayoutTokens.wrapper}
          style={
            {
              '--sidebar-width': isCollapse ? '5rem' : '16rem',
            } as React.CSSProperties
          }
        >
          <SidebarGroup
            sidebarTitle="CRM"
            items={filteredItems}
            isCollapse={isCollapse}
            profileFullName={user?.firstName + ' ' + user?.lastName}
            profileRole={user?.role ?? ''}
            onLogout={logout}
            onNavigateProfile={() =>
              navigate(ROUTES.PROFILE, { replace: true })
            }
          />
          {!isCollapse && (
            <Button
              aria-label="Sidebarni yig'ish"
              className={mainLayoutTokens.sidebarToggle}
              onClick={toggleSidebar}
            >
              <PanelLeftClose />
            </Button>
          )}
        </SidebarProvider>

        <main className={mainLayoutTokens.main}>
          {isCollapse && (
            <header className={mainLayoutTokens.header}>
              <Button
                aria-label="Sidebarni ochish"
                className={mainLayoutTokens.headerToggle}
                onClick={toggleSidebar}
              >
                <PanelRightClose />
              </Button>
            </header>
          )}
          <div className={mainLayoutTokens.content}>
            <Outlet />
          </div>
        </main>
      </aside>
    </React.Fragment>
  )
}
