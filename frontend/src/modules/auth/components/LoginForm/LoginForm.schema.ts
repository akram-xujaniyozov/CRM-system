import * as z from "zod";
import { PASSWORD_SCHEMA, EMAIL_SCHEMA } from "@/shared/constants";

export const loginSchema = z.object({
  email: EMAIL_SCHEMA,
  password: PASSWORD_SCHEMA,
});

export const loginFormDefaultValues = {
  email: process.env.NODE_ENV === "development" ? "admin@gmail.com" : "",
  password: process.env.NODE_ENV === "development" ? "secret129504" : "",
};

export type LoginFormTypes = z.infer<typeof loginSchema>;
