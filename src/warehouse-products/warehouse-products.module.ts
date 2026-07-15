import { Module } from '@nestjs/common';
import { WarehouseProductsService } from './warehouse-products.service';
import { WarehouseProductsController } from './warehouse-products.controller';
import { AuthModule } from 'src/AuthModule/auth.module';

@Module({
  imports: [AuthModule],
  providers: [WarehouseProductsService],
  controllers: [WarehouseProductsController]
})
export class WarehouseProductsModule {}
