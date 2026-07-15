import { Injectable } from '@nestjs/common';
import { Kysely } from 'kysely';
import { DB } from '../database/database.types';
import { CreateWarehouseProductDto } from './dto/create-warehouse-product.dto';
import { UpdateWarehouseProductDto } from './dto/update-warehouse-product.dto';

@Injectable()
export class WarehouseProductsService {
  constructor(private readonly db: Kysely<DB>) {}

  async create(dto: CreateWarehouseProductDto) {
    return this.db
      .insertInto('warehouse_products')
      .values(dto)
      .returningAll()
      .executeTakeFirstOrThrow();
  }

  async findByWarehouse(warehouseId: string) {
    return this.db
      .selectFrom('warehouse_products')
      .selectAll()
      .where('warehouse_id', '=', warehouseId)
      .execute();
  }

  async findByProduct(productId: string) {
    return this.db
      .selectFrom('warehouse_products')
      .selectAll()
      .where('product_id', '=', productId)
      .execute();
  }

  async update(dto: UpdateWarehouseProductDto) {
    return this.db
      .updateTable('warehouse_products')
      .set({
        quantity: dto.quantity,
      })
      .where('warehouse_id', '=', dto.warehouse_id)
      .where('product_id', '=', dto.product_id)
      .returningAll()
      .executeTakeFirst();
  }

  async remove(
    warehouseId: string,
    productId: string,
  ) {
    return this.db
      .deleteFrom('warehouse_products')
      .where('warehouse_id', '=', warehouseId)
      .where('product_id', '=', productId)
      .returningAll()
      .executeTakeFirst();
  }
}