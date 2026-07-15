import { Injectable } from '@nestjs/common';
import { Kysely } from 'kysely';
import { DB } from '../database/database.types';
import { CreateStockMovementDto } from './dto/create-stock-movement.dto';
import { BadRequestException } from '@nestjs/common';
import { OperationType } from '../common/enums/operation-type.enum';

@Injectable()
export class StockMovementsService {
  constructor(private readonly db: Kysely<DB>) {}

private async getWarehouseProduct(
  db: Kysely<DB>,
  warehouseId: string,
  productId: string,
) {
  return db
    .selectFrom('warehouse_products')
    .selectAll()
    .where('warehouse_id', '=', warehouseId)
    .where('product_id', '=', productId)
    .executeTakeFirst();
}

private async createMovement(
  db: Kysely<DB>,
  dto: CreateStockMovementDto,
  createdBy: string,
) {
  return db
    .insertInto('stock_movements')
    .values({
      ...dto,
      created_by: createdBy,
      operation_date: new Date(),
    })
    .returningAll()
    .executeTakeFirstOrThrow();
}

private async updateWarehouseProduct(
  db: Kysely<DB>,
  warehouseId: string,
  productId: string,
  quantity: number,
) {
  return db
    .updateTable('warehouse_products')
    .set({
      quantity,
    })
    .where('warehouse_id', '=', warehouseId)
    .where('product_id', '=', productId)
    .executeTakeFirst();
}

async create(
  dto: CreateStockMovementDto,
  createdBy: string,
) {
  return this.db.transaction().execute(async (trx) => {
    const warehouseProduct =
      await this.getWarehouseProduct(
        trx,
        dto.warehouse_id,
        dto.product_id,
      );

    switch (dto.operation_type) {
      case OperationType.Arrival:
      case OperationType.Return: {
        const newQuantity =
          (warehouseProduct?.quantity ?? 0) + dto.quantity;

        if (!warehouseProduct) {
          await trx
            .insertInto('warehouse_products')
            .values({
              warehouse_id: dto.warehouse_id,
              product_id: dto.product_id,
              quantity: newQuantity,
            })
            .executeTakeFirst();
        } else {
          await this.updateWarehouseProduct(
            trx,
            dto.warehouse_id,
            dto.product_id,
            newQuantity,
          );
        }

        return this.createMovement(trx, dto, createdBy);
      }

      case OperationType.Sale:
      case OperationType.Damage:
      case OperationType.WriteOff: {
        if (!warehouseProduct) {
          throw new BadRequestException(
            'Product not found in warehouse',
          );
        }

        if (warehouseProduct.quantity < dto.quantity) {
          throw new BadRequestException(
            'Not enough products in warehouse',
          );
        }

        await this.updateWarehouseProduct(
          trx,
          dto.warehouse_id,
          dto.product_id,
          warehouseProduct.quantity - dto.quantity,
        );

        return this.createMovement(trx, dto, createdBy);
      }

      case OperationType.InventoryAdjustment: {
        if (!warehouseProduct) {
          await trx
            .insertInto('warehouse_products')
            .values({
              warehouse_id: dto.warehouse_id,
              product_id: dto.product_id,
              quantity: dto.quantity,
            })
            .executeTakeFirst();
        } else {
          await this.updateWarehouseProduct(
            trx,
            dto.warehouse_id,
            dto.product_id,
            dto.quantity,
          );
        }

        return this.createMovement(trx, dto, createdBy);
      }

      default:
        throw new BadRequestException(
          'Unsupported operation',
        );
    }
  });
}

async findAll() {
  return this.db
    .selectFrom('stock_movements')
    .selectAll()
    .orderBy('operation_date', 'desc')
    .execute();
}

async findOne(id: string) {
  return this.db
    .selectFrom('stock_movements')
    .selectAll()
    .where('id', '=', id)
    .executeTakeFirst();
}
}