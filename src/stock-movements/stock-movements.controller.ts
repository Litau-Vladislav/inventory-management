import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
  NotFoundException,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import type { Request } from 'express';
import { StockMovementsService } from './stock-movements.service';
import { CreateStockMovementDto } from './dto/create-stock-movement.dto';
import { StockMovementResponseDto } from './dto/stock-movement-response.dto';
import { JwtAuthGuard } from '../AuthModule/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Serialize } from '../common/decorators/serialize.decorator';
import { UserRole } from '../common/enums/user-role.enum';
import { Req } from '@nestjs/common';

@ApiTags('stock-movements')
@ApiBearerAuth()
@Controller('stock-movements')
@UseGuards(JwtAuthGuard, RolesGuard)
export class StockMovementsController {
  constructor(
    private readonly stockMovementsService: StockMovementsService,
  ) {}

  @Post()
@Roles(UserRole.Admin, UserRole.Warehouse)
@Serialize(StockMovementResponseDto)
@ApiOperation({ summary: 'Create stock movement' })
@ApiResponse({
  status: 201,
  description: 'Stock movement created',
})
async create(
  @Body() dto: CreateStockMovementDto,
  @Req() request: Request,
) {
  return this.stockMovementsService.create(
    dto,
    request.user!.sub,
  );
}

@Get()
@Roles(UserRole.Admin, UserRole.Accountant)
@Serialize(StockMovementResponseDto)
@ApiOperation({ summary: 'Get all stock movements' })
findAll() {
  return this.stockMovementsService.findAll();
}

@Get(':id')
@Roles(UserRole.Admin, UserRole.Accountant)
@Serialize(StockMovementResponseDto)
@ApiOperation({ summary: 'Get stock movement by id' })
async findOne(@Param('id') id: string) {
  const movement =
    await this.stockMovementsService.findOne(id);

  if (!movement) {
    throw new NotFoundException(
      'Stock movement not found',
    );
  }

  return movement;
}


}