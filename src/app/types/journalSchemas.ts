import { z } from "zod";

export const journalFormSchema = z.object({
  id: z.number().positive().nullish(),
  text: z.string().min(1),
});

export const journalDeleteSchema = z.object({
  id: z.number().positive(),
});
