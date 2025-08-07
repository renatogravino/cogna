import { z } from "zod";
import { pt } from "zod/locales";
z.config(pt());

export const signinValidateSchema = z.object({
  email: z.email().min(1),
  password: z.string().min(8),
});

export type SigninValidateFormData = z.infer<typeof signinValidateSchema>
