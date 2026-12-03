import { LoginForm } from '@/modules/auth/components/LoginForm'

import { loginPageTokens as tokens } from './LoginPage.tokens'
import { Headline } from '@/shared/components/ui'

export const LoginPage = () => {
  return (
    <div className={tokens.root}>
      <div className={tokens.logoWrapper}>
        <Headline variant="h1" className="text-5xl text-green-500">
          WebTexno Mini CRM
        </Headline>
      </div>
      <div className={tokens.formWrapper}>
        <LoginForm />
      </div>
    </div>
  )
}
