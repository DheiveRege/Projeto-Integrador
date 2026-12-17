import z from 'zod';
import { CreateCarDTO } from './CreateCarDTO.dto';

export const UpadateCarDTO = CreateCarDTO.partial();

export type UpadateCarDTO = z.infer<typeof UpadateCarDTO>