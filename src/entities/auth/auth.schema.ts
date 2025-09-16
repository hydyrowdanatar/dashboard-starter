import { UserRoleEnum } from '~shared/utils/constant/userRole.ts';
import z from 'zod';

export const ProfileDtoSchema = z.object({
  data: z.object({
    id: z.number(),
    username: z.string(),
    phone_number: z.string(),
    role: UserRoleEnum,
  }),
});