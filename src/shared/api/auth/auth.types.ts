import z from 'zod';
import { LoginDtoSchema } from '~shared/api/auth/auth.shema.ts';

export type LoginDto = z.infer<typeof LoginDtoSchema>