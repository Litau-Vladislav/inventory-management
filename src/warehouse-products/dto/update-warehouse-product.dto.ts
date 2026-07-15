import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsPositive, IsUUID } from 'class-validator';

export class UpdateWarehouseProductDto {
  @ApiProperty()
  @IsUUID()
  warehouse_id: string;

  @ApiProperty()
  @IsUUID()
  product_id: string;

  @ApiProperty({
    example: 300,
  })
  @IsInt()
  @IsPositive()
  quantity: number;
}