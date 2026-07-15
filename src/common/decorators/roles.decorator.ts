import { SetMetadata } from '@nestjs/common';
import { UserRoleEnum } from '../../database/database.types';

export const ROLES_KEY = 'roles';

export const Roles = (...roles: UserRoleEnum[]) =>
  SetMetadata(ROLES_KEY, roles);