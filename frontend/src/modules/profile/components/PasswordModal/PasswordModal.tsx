/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import {
  passwordSchema,
  type PasswordFormTypes,
  passwordDefaultValues as defaultValues,
} from "./PasswordModal.schema";
import { passwordModalTokens as tokens } from "./PasswordModal.tokens";
import type { PasswordModalProps } from "./PasswordModal.types";
import { PasswordInput } from "@/shared/components/custom";
import {
  Button,
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Headline,
} from "@/shared/components/ui";
import { getFieldStatus } from "@/shared/utils";

export const PasswordModal = ({
  open,
  onOpenChange,
  onSubmit,
}: PasswordModalProps) => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, touchedFields, dirtyFields },
  } = useForm<PasswordFormTypes>({
    defaultValues,
    resolver: zodResolver(passwordSchema),
    mode: "onChange",
  });

  const handleClose = (value: boolean) => {
    if (!value) reset();
    onOpenChange(value);
  };

  const handleOnSubmit: SubmitHandler<PasswordFormTypes> = (data) => {
    onSubmit?.(data);
    handleClose(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className={tokens.content}>
        <DialogHeader>
          <DialogTitle asChild>
            <Headline variant="h4" weight="font-bold" className={tokens.title}>
              Parolni yangilash
            </Headline>
          </DialogTitle>
        </DialogHeader>
        <form
          noValidate
          onSubmit={handleSubmit(handleOnSubmit)}
          className={tokens.form}
        >
          <Controller
            name="oldPassword"
            control={control}
            render={({ field }) => (
              <PasswordInput
                {...field}
                label="Eski parol"
                status={getFieldStatus("oldPassword", {
                  touchedFields,
                  dirtyFields,
                  errors,
                })}
                message={errors.oldPassword?.message}
              />
            )}
          />
          <Controller
            name="newPassword"
            control={control}
            render={({ field }) => (
              <PasswordInput
                {...field}
                label="Yangi parol"
                status={getFieldStatus("newPassword", {
                  touchedFields,
                  dirtyFields,
                  errors,
                })}
                message={errors.newPassword?.message}
              />
            )}
          />
          <DialogFooter className={tokens.footer}>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleClose(false)}
            >
              Bekor qilish
            </Button>
            <Button type="submit" variant="success">
              Saqlash
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
