import z from "zod";

export const taskSchema = z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
    status: z.enum(["PENDING", "IN_PROCESS", "COMPLETED"])
});

export type TaskFormBody = z.infer<typeof taskSchema>;