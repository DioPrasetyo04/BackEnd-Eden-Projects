import { z } from "zod";

export const createReligionSchema = z.object({
  name: z.string().min(3),
  is_active: z.coerce.number().default(1),
  photo: z.any().optional(),
}).strict();

export const updateReligionSchema = createReligionSchema.partial();

export type CreateReligionSchema = z.infer<typeof createReligionSchema>;
export type UpdateReligionSchema = z.infer<typeof updateReligionSchema>;

