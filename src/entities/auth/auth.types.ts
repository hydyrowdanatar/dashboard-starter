import z from 'zod';
import { ProfileDtoSchema } from './auth.schema.ts';

export type Profile = z.infer<typeof ProfileDtoSchema>