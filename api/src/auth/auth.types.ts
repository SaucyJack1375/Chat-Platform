import type { Request } from 'express';
import type { UserRole } from '../../generated/prisma/index.js';

export interface AuthenticatedUser {
  id: number;
  role: UserRole;
}

export type AuthenticatedRequest = Request & {
  user?: AuthenticatedUser;
};
