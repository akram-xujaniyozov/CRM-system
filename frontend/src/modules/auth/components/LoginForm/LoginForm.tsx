import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";

import {
  loginSchema,
  type LoginFormTypes,
  loginFormDefaultValues as defaultValues,
} from "./LoginForm.schema";

import { loginFormTokens as tokens } from "./LoginForm.tokens";
import { useLogin } from "../../hooks";
import { InputGroup } from "@/shared/components/custom";
import { Button, Headline } from "@/shared/components/ui";
import { getFieldStatus } from "@/shared/utils";

export const LoginForm = () => {
  const {
    control,
    handleSubmit,
    formState: { errors, touchedFields, dirtyFields, isValid },
  } = useForm<LoginFormTypes>({
    defaultValues,
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  const { login, isPending } = useLogin();

  const handleOnSubmit: SubmitHandler<LoginFormTypes> = (data) => {
    login(data);
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(handleOnSubmit)}
      className={tokens.form}
    >
      <Headline variant="h2" className={tokens.title}>
        Tizimga kirish
      </Headline>

      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <InputGroup
            {...field}
            id="email"
            type="email"
            label="Email"
            placeholder="Email manzilingizni kiriting"
            status={getFieldStatus("email", {
              touchedFields,
              dirtyFields,
              errors,
            })}
            message={errors.email?.message}
          />
        )}
      />

      <Controller
        name="password"
        control={control}
        render={({ field }) => (
          <InputGroup
            {...field}
            id="password"
            type="password"
            label="Parol"
            placeholder="Parolni kiriting"
            status={getFieldStatus("password", {
              touchedFields,
              dirtyFields,
              errors,
            })}
            message={errors.password?.message}
          />
        )}
      />

      <Button
        variant="success"
        type="submit"
        className="mt-5"
        disabled={!isValid || isPending}
      >
        Kirish
      </Button>
    </form>
  );
};
