import { Injectable } from '@nestjs/common';
import { Kysely } from 'kysely';
import { DB } from '../database/database.types';
import { CreateWarehouseDto } from './dto/create-warehouse.dto';
import { UpdateWarehouseDto } from './dto/update-warehouse.dto';

@Injectable()
export class WarehousesService {
    constructor(private readonly db: Kysely<DB>) {}

    async create(dto: CreateWarehouseDto) {
      return this.db
        .insertInto('warehouses')
        .values(dto)
        .returningAll()
        .executeTakeFirstOrThrow();
    }

    async findAll() {
      return this.db
        .selectFrom('warehouses')
        .selectAll()
        .execute();
    }

    async findOne(id: string) {
      return this.db
        .selectFrom('warehouses')
        .selectAll()
        .where('id', '=', id)
        .executeTakeFirst();
    }

    async update(id: string, dto: UpdateWarehouseDto) {
      return this.db
        .updateTable('warehouses')
        .set({
        ...dto,
        updated_at: new Date(),
        })
        .where('id', '=', id)
        .returningAll()
        .executeTakeFirst();
    }

    async remove(id: string) {
      return this.db
        .deleteFrom('warehouses')
        .where('id', '=', id)
        .returningAll()
        .executeTakeFirst();
    }


}

