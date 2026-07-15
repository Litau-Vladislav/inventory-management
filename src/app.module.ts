import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module.js';
import { UsersModule } from './users/users.module';
import { AuthModule } from './AuthModule/auth.module';
import { ProductsModule } from './products/products.module';
import { WarehousesModule } from './warehouses/warehouses.module';
import { WarehouseProductsModule } from './warehouse-products/warehouse-products.module';
import { StockMovementsModule } from './stock-movements/stock-movements.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,      
      envFilePath: '.env',
    }),
    DatabaseModule,
    UsersModule,
    AuthModule,
    ProductsModule,
    WarehousesModule,
    WarehouseProductsModule,
    StockMovementsModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}