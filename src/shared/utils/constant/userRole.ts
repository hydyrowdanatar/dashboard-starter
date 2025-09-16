import { z } from 'zod';

export const UserRoleEnum = z.enum(['admin', 'super_admin']);
export type UserRole = z.infer<typeof UserRoleEnum>;
