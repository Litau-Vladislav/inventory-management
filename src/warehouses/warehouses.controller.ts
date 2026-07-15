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
import { WarehousesService } from './warehouses.service';
import { CreateWarehouseDto } from './dto/create-warehouse.dto';
import { UpdateWarehouseDto } from './dto/update-warehouse.dto';
import { WarehouseResponseDto } from './dto/warehouse-response.dto';
import { JwtAuthGuard } from '../AuthModule/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Serialize } from '../common/decorators/serialize.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../common/enums/user-role.enum';

@Controller('warehouses')
@ApiTags('warehouses')
@ApiBearerAuth()
@Controller('warehouses')
@UseGuards(JwtAuthGuard, RolesGuard)
export class WarehousesController {
    constructor(private readonly warehousesService: WarehousesService) {}

    @Post()
    @Roles(UserRole.Admin)
    @Serialize(WarehouseResponseDto)
    @ApiOperation({ summary: 'Create warehouse' })
    @ApiResponse({
    status: 201,
    description: 'Warehouse created',
    })
    create(@Body() dto: CreateWarehouseDto) {
    return this.warehousesService.create(dto);
    }

    @Get()
    @Roles(UserRole.Admin)
    @Serialize(WarehouseResponseDto)
    @ApiOperation({ summary: 'Get all warehouses' })
    @ApiResponse({
    status: 200,
    description: 'List of warehouses',
    })
    findAll() {
    return this.warehousesService.findAll();
    }

    @Get(':id')
    @Roles(UserRole.Admin)
    @Serialize(WarehouseResponseDto)
    @ApiOperation({ summary: 'Get warehouse by ID' })
    @ApiResponse({
    status: 200,
    description: 'Warehouse found',
    })
    async findOne(@Param('id') id: string) {
    const warehouse = await this.warehousesService.findOne(id);

    if (!warehouse) {
        throw new NotFoundException('Warehouse not found');
    }

    return warehouse;
    }

    @Patch(':id')
    @Roles(UserRole.Admin)
    @Serialize(WarehouseResponseDto)
    @ApiOperation({ summary: 'Update warehouse' })
    @ApiResponse({
    status: 200,
    description: 'Warehouse updated',
    })
    async update(
    @Param('id') id: string,
    @Body() dto: UpdateWarehouseDto,
    ) {
    const warehouse = await this.warehousesService.update(id, dto);

    if (!warehouse) {
        throw new NotFoundException('Warehouse not found');
    }

    return warehouse;
    }

    @Delete(':id')
    @Roles(UserRole.Admin)
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation({ summary: 'Delete warehouse' })
    @ApiResponse({
    status: 204,
    description: 'Warehouse deleted',
    })
    async remove(@Param('id') id: string) {
    const warehouse = await this.warehousesService.remove(id);

    if (!warehouse) {
        throw new NotFoundException('Warehouse not found');
    }
    }
}
