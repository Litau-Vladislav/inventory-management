import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
  NotFoundException,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { WarehouseProductsService } from './warehouse-products.service';
import { CreateWarehouseProductDto } from './dto/create-warehouse-product.dto';
import { UpdateWarehouseProductDto } from './dto/update-warehouse-product.dto';
import { WarehouseProductResponseDto } from './dto/warehouse-product-response.dto';
import { JwtAuthGuard } from '../AuthModule/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Serialize } from '../common/decorators/serialize.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../common/enums/user-role.enum';

@ApiTags('warehouse-products')
@ApiBearerAuth()
@Controller('warehouse-products')
@UseGuards(JwtAuthGuard, RolesGuard)
export class WarehouseProductsController {
  constructor(
    private readonly warehouseProductsService: WarehouseProductsService,
  ) {}

  @Post()
  @Roles(UserRole.Admin)
  @Serialize(WarehouseProductResponseDto)
  @ApiOperation({ summary: 'Add product to warehouse' })
  @ApiResponse({ status: 201, description: 'Product added to warehouse' })
  create(@Body() dto: CreateWarehouseProductDto) {
    return this.warehouseProductsService.create(dto);
  }

  @Get('warehouse/:warehouseId')
  @Roles(UserRole.Admin)
  @Serialize(WarehouseProductResponseDto)
  @ApiOperation({ summary: 'Get warehouse contents' })
  findByWarehouse(@Param('warehouseId') warehouseId: string) {
    return this.warehouseProductsService.findByWarehouse(warehouseId);
  }

  @Get('product/:productId')
  @Roles(UserRole.Admin)
  @Serialize(WarehouseProductResponseDto)
  @ApiOperation({ summary: 'Get product locations' })
  findByProduct(@Param('productId') productId: string) {
    return this.warehouseProductsService.findByProduct(productId);
  }

  @Patch()
  @Roles(UserRole.Admin)
  @Serialize(WarehouseProductResponseDto)
  @ApiOperation({ summary: 'Update product quantity' })
  async update(@Body() dto: UpdateWarehouseProductDto) {
    const updated = await this.warehouseProductsService.update(dto);

    if (!updated) {
      throw new NotFoundException(
        'Warehouse product record not found',
      );
    }

    return updated;
  }

  @Delete(':warehouseId/:productId')
  @Roles(UserRole.Admin)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remove product from warehouse' })
  async remove(
    @Param('warehouseId') warehouseId: string,
    @Param('productId') productId: string,
  ) {
    const deleted = await this.warehouseProductsService.remove(
      warehouseId,
      productId,
    );

    if (!deleted) {
      throw new NotFoundException(
        'Warehouse product record not found',
      );
    }
  }
}