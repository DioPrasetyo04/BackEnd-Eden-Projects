import { z } from "zod";

export const createRoleSchema = z
  .object({
    name: z
      .string()
      .min(3, "Name must be at least 3 characters")
      .max(100, "Name must be at most 100 characters"),
    is_active: z.coerce.number().min(0).max(1).optional(),
  })
  .strict();

export const updateRoleSchema = createRoleSchema.partial();

export type CreateRoleSchema = z.infer<typeof createRoleSchema>;
export type UpdateRoleSchema = z.infer<typeof updateRoleSchema>;
