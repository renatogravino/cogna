import { z } from "zod";
import { pt } from "zod/locales";
z.config(pt());

export const UserValidateSchema = z.object({
  id: z.string().optional(),
  email: z.email().min(1),
  password: z.string().min(8),
  confirmPassword: z.string().min(8),
}).refine((data) => data.password === data.confirmPassword, {
  message: "As senhas precisam ser iguais",
  path: ["confirmPassword"],
});

export type UserValidateFormData = z.infer<typeof UserValidateSchema>
