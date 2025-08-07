import { z } from "zod";
import { pt } from "zod/locales";
z.config(pt());

export const productValidateSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1),
  price: z.number().positive().multipleOf(0.01),
  quantity: z.number().optional(),
  image: z.url().optional(),
  description: z.string().optional()
});

export type ProductValidateFormData = z.infer<typeof productValidateSchema>
