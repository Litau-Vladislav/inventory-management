import { Module } from '@nestjs/common';
import { StockMovementsController } from './stock-movements.controller';
import { StockMovementsService } from './stock-movements.service';
import { AuthModule } from 'src/AuthModule/auth.module';

@Module({
  imports: [AuthModule],
  controllers: [StockMovementsController],
  providers: [StockMovementsService]
})
export class StockMovementsModule {}
