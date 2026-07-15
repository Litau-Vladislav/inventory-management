// src/users/users.controller.ts
import {
  Controller,
  Get,
  UseGuards,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  NotFoundException,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto'; 
import { JwtAuthGuard } from '../AuthModule/guards/jwt-auth.guard';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import * as bcrypt from 'bcrypt';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../common/enums/user-role.enum';

@ApiTags('users')
@ApiBearerAuth()
@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @Roles(UserRole.Admin)
  async create(@Body() createUserDto: CreateUserDto) {
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
    return this.usersService.create(createUserDto, hashedPassword);
  }

  @Get()
  @ApiOperation({ summary: 'Get all users (Admin only)' })
  @ApiResponse({ status: 200, description: 'List of users' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @Roles(UserRole.Admin)
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  @Roles(UserRole.Admin)
  async findOne(@Param('id') id: string) {
    const user = await this.usersService.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  // @Patch(':id')
  // @Roles(UserRole.Admin)
  // async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
  //   const updated = await this.usersService.update(id, updateUserDto);
  //   if (!updated) {
  //     throw new NotFoundException('User not found');
  //   }
  //   return updated;
  // }

  // @Delete(':id')
  // @Roles(UserRole.Admin)
  // @HttpCode(HttpStatus.NO_CONTENT)
  // async remove(@Param('id') id: string) {
  //   const result = await this.usersService.remove(id);
  //   if (!result) {
  //     throw new NotFoundException('User not found');
  //   }
  // }
}