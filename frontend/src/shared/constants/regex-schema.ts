import * as z from "zod";

export const PASSWORD_SCHEMA = z
  .string()
  .min(8, { message: "Parol kamida 8 ta belgidan iborat bo'lishi kerak" });
// .regex(/[A-Z]/, { message: "Parolda kamida bitta katta harf bo'lishi kerak" })
// .regex(/[a-z]/, {
//   message: "Parolda kamida bitta kichik harf bo'lishi kerak",
// })
// .regex(/[0-9]/, { message: "Parolda kamida bitta raqam bo'lishi kerak" })
// .regex(/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/, {
//   message: "Parolda kamida bitta maxsus belgi bo'lishi kerak",
// });

export const EMAIL_SCHEMA = z
  .string()
  .trim()
  .min(1, "Email manzilini kiriting")
  .regex(
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    "To'g'ri email manzil kiriting",
  );
