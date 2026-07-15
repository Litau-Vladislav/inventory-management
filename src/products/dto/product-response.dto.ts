import { Exclude, Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

@Exclude()
export class ProductResponseDto {
  @ApiProperty({
    description: 'Unique product ID (UUID)',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @Expose()
  id: string;

  @ApiProperty({
    description: 'Product name',
    example: 'iPhone 16 Pro',
  })
  @Expose()
  product_name: string;

  @ApiProperty({
    description: 'Product description',
    example: 'Apple smartphone with 256 GB storage',
    required: false,
    nullable: true,
  })
  @Expose()
  description?: string;

  @ApiProperty({
    description: 'Product price in minor currency units (kopecks/cents)',
    example: 129990,
  })
  @Expose()
  price_minor: number;

  @ApiProperty({
    description: 'Measurement unit',
    example: 'pcs',
  })
  @Expose()
  unit: string;

  @ApiProperty({
    description: 'Volume per unit (cm³)',
    example: 1200,
  })
  @Expose()
  volume_per_unit: number;

  @ApiProperty({
    description: 'Creation date',
    example: '2026-07-15T12:00:00.000Z',
  })
  @Expose()
  created_at: Date;

  @ApiProperty({
    description: 'Last update date',
    example: '2026-07-15T12:30:00.000Z',
  })
  @Expose()
  updated_at: Date;
}