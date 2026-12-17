import z from 'zod';
import { CreateIncidentDTO } from './CreateIncidentsDTO';

export const UpdateIncidentDTO = CreateIncidentDTO.partial();

export type UpdateIncidentDTO = z.infer<typeof UpdateIncidentDTO>;