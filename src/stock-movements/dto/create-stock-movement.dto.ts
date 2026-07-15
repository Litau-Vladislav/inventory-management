import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { OperationType } from '../../common/enums/operation-type.enum';

export class CreateStockMovementDto {
  @ApiProperty()
  @IsUUID()
  warehouse_id: string;

  @ApiProperty()
  @IsUUID()
  product_id: string;

  @ApiProperty({
    enum: [
      'arrival',
      'sale',
      'damage',
      'write_off',
      'return',
      'inventory_adjustment',
    ],
  })
  @IsEnum([
    'arrival',
    'sale',
    'damage',
    'write_off',
    'return',
    'inventory_adjustment',
  ])
  operation_type: OperationType;

  @ApiProperty({
    description: 'Количество товара',
    example: 5,
  })
  @IsInt()
  @Min(1)
  quantity: number;

  @ApiPropertyOptional({
    example: 'Поврежден при разгрузке',
  })
  @IsOptional()
  @IsString()
  note?: string;
}