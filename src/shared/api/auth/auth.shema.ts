import z from 'zod';
import { UserRoleEnum } from '~shared/utils/constant/userRole.ts';

export const LoginDtoSchema = z.object({
  password: z.string().min(3, {
    message: 'Azyndan 3 harp bolmaly...',
  }),
  phone_number: z.string(),
});

export const LoginResponseDtoSchema = z.object({
  data: z.object({
    token: z.string().min(10),
  }),
});

export const ProfileDtoSchema = z.object({
  data: z.object({
    id: z.number(),
    username: z.string(),
    phone_number: z.string(),
    role: UserRoleEnum,
  }),
});


