import z from "zod";

export const createUserSchema = z.object({
    name: z.string().min(3, "Name must be at least 3 characters"),
    email: z.string().email("Invalid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    address: z.string().optional(),
    date_of_birth: z.string().optional(),
    religion_id: z.coerce.number(),
    email_verified_at: z.string().optional(),
    roles: z.preprocess(
        (val) => (Array.isArray(val) ? val : [val]),
        z.array(z.coerce.number()).min(1)
    ),
    is_active: z.coerce.number().optional(),
}).strict();

export const updateUserSchema = createUserSchema.partial();

export type CreateUserSchema = z.infer<typeof createUserSchema>;
export type UpdateUserSchema = z.infer<typeof updateUserSchema>;