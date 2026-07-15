import { Exclude, Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

@Exclude()
export class WarehouseProductResponseDto {
  @ApiProperty()
  @Expose()
  warehouse_id: string;

  @ApiProperty()
  @Expose()
  product_id: string;

  @ApiProperty()
  @Expose()
  quantity: number;
}