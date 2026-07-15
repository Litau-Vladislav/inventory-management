import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @ApiPropertyOptional({
    description: 'User email address (unique)',
    example: 'updated.email@example.com',
    maxLength: 255,
  })
  email?: string;

  @ApiPropertyOptional({
    description: 'New password (minimum 8 characters)',
    example: 'NewSecurePass456!',
    minLength: 8,
    maxLength: 100,
  })
  password?: string;

  @ApiPropertyOptional({
    description: 'User role',
    enum: ['Admin', 'Warehouse', 'Accountant'],
    example: 'Accountant',
  })
  role?: 'Admin' | 'Warehouse' | 'Accountant';
}