import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  IsPositive,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateWarehouseDto {
  @ApiProperty({
    description: 'Warehouse name',
    example: 'Main warehouse',
  })
  @IsString()
  @MaxLength(255)
  warehouse_name: string;

  @ApiProperty({
    description: 'Warehouse address',
    example: '123 Industrial St, Helsinki',
  })
  @IsString()
  address: string;

  @ApiProperty({
    description: 'Maximum warehouse volume in cm³',
    example: 500000,
  })
  @IsInt()
  @IsPositive()
  max_volume: number;
}