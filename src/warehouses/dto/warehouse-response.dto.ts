import { Exclude, Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

@Exclude()
export class WarehouseResponseDto {
  @ApiProperty({
    description: 'Warehouse UUID',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @Expose()
  id: string;

  @ApiProperty({
    description: 'Warehouse name',
    example: 'Main warehouse',
  })
  @Expose()
  warehouse_name: string;

  @ApiProperty({
    description: 'Warehouse address',
    example: '123 Industrial St, Helsinki',
  })
  @Expose()
  address: string;

  @ApiProperty({
    description: 'Maximum warehouse volume in cm³',
    example: 500000,
  })
  @Expose()
  max_volume: number;

  @ApiProperty({
    description: 'Warehouse creation date',
  })
  @Expose()
  created_at: Date;

  @ApiProperty({
    description: 'Warehouse last update date',
  })
  @Expose()
  updated_at: Date;
}