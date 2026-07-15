import { Exclude, Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

@Exclude()
export class UserResponseDto {
  @ApiProperty({ description: 'Unique user ID (UUID)' })
  @Expose()
  id: string;

  @ApiProperty({ description: 'User email address' })
  @Expose()
  email: string;

  @ApiProperty({ description: 'User role', enum: ['Admin', 'Warehouse', 'Accountant'] })
  @Expose()
  role: 'Admin' | 'Warehouse' | 'Accountant';

  @ApiProperty({ description: 'Creation timestamp' })
  @Expose()
  created_at: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  @Expose()
  updated_at: Date;

  @Exclude()
  password_hash: string;
}