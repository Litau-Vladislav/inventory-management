import { Exclude, Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

@Exclude()
export class StockMovementResponseDto {
  @Expose()
  @ApiProperty()
  id: string;

  @Expose()
  @ApiProperty()
  warehouse_id: string;

  @Expose()
  @ApiProperty()
  product_id: string;

  @Expose()
  @ApiProperty()
  operation_type: string;

  @Expose()
  @ApiProperty()
  quantity: number;

  @Expose()
  @ApiProperty()
  operation_date: Date;

  @Expose()
  @ApiProperty()
  created_by: string;

  @Expose()
  @ApiProperty({
    nullable: true,
  })
  note?: string | null;

  @Expose()
  @ApiProperty()
  created_at: Date;
}