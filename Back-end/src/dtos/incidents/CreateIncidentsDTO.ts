
import z from 'zod';

export const CreateIncidentDTO = z.object({
    data: z.string()
        .min(1, 'Data is required')
        .max(255, 'Data must have max 255 characters'),


});

export type CreateIncidentDTO = z.infer<typeof CreateIncidentDTO>;
