import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsPositive, IsUUID } from 'class-validator';

export class CreateWarehouseProductDto {
  @ApiProperty({
    description: 'Warehouse UUID',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @IsUUID()
  warehouse_id: string;

  @ApiProperty({
    description: 'Product UUID',
    example: '550e8400-e29b-41d4-a716-446655440001',
  })
  @IsUUID()
  product_id: string;

  @ApiProperty({
    description: 'Product quantity',
    example: 150,
  })
  @IsInt()
  @IsPositive()
  quantity: number;
}