import { loginPageTokens as tokens } from "./LoginPage.tokens";
import { LogoText } from "@/assets/images";
import { LoginForm } from "@/modules/auth/components";

export const LoginPage = () => {
  return (
    <div className={tokens.root}>
      <div className={tokens.logoWrapper}>
        <img src={LogoText} alt="mp-logo" className={tokens.logo} />
      </div>
      <div className={tokens.formWrapper}>
        <LoginForm />
      </div>
    </div>
  );
};
