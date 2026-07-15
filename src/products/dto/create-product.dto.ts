import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({
    example: 'iPhone 16 Pro',
    description: 'Product name',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  product_name: string;

  @ApiProperty({
    example: 'Apple smartphone',
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    example: 129990,
    description: 'Price in minor units (kopecks/cents)',
  })
  @IsInt()
  @Min(0)
  price_minor: number;

  @ApiProperty({
    example: 'pcs',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  unit: string;

  @ApiProperty({
    example: 1200,
    description: 'Volume per unit (cm³)',
  })
  @IsInt()
  @IsPositive()
  volume_per_unit: number;
}