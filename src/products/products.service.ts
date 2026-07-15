import { Injectable } from '@nestjs/common';
import { Kysely } from 'kysely';
import { DB } from '../database/database.types';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
    constructor(private readonly db: Kysely<DB>) {}

    async create(dto: CreateProductDto) {
      return this.db
        .insertInto('products')
        .values(dto)
        .returningAll()
        .executeTakeFirstOrThrow();
    }

    async findAll() {
      return this.db
        .selectFrom('products')
        .selectAll()
        .execute();
    }

    async findOne(id: string) {
      return this.db
        .selectFrom('products')
        .selectAll()
        .where('id', '=', id)
        .executeTakeFirst();
    }

    async update(id: string, dto: UpdateProductDto) {
      return this.db
        .updateTable('products')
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
        .deleteFrom('products')
        .where('id', '=', id)
        .executeTakeFirst();
    }


}

