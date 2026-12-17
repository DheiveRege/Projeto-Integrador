import z, { number } from 'zod';

export const CreateCarDTO = z.object({
    license_plate: z.string()
        .min(7, 'License plate must have least 7 charcter')
        .max(7, 'license plate must have max 7 character'),


})
export type CreateCarDTO = z.infer<typeof CreateCarDTO>