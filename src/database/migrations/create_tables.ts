// src/database/migrations/create_tables.ts
import { Kysely, sql } from 'kysely';

export async function up(db: Kysely<any>): Promise<void> {

  await sql`
  CREATE TYPE operation_type_enum AS ENUM (
    'arrival',
    'sale',
    'damage',
    'write_off',
    'return',
    'inventory_adjustment'
  )
`.execute(db);

await sql`
  CREATE TYPE user_role_enum AS ENUM (
    'Admin',
    'Warehouse',
    'Accountant'
  )
`.execute(db);

  // Таблица пользователей
  await db.schema
    .createTable('users')
    .addColumn('id', 'uuid', (col) => col.primaryKey().defaultTo(sql`gen_random_uuid()`))
    .addColumn('email', 'varchar(255)', (col) => col.notNull().unique())
    .addColumn('password_hash', 'varchar(255)', (col) => col.notNull())
    .addColumn('role', sql`user_role_enum`, (col) => col.notNull())
    .addColumn('created_at', 'timestamptz', (col) => col.notNull().defaultTo(sql`now()`))
    .addColumn('updated_at', 'timestamptz', (col) => col.notNull().defaultTo(sql`now()`))
    .execute();

  // Таблица складов
  await db.schema
    .createTable('warehouses')
    .addColumn('id', 'uuid', (col) => col.primaryKey().defaultTo(sql`gen_random_uuid()`))
    .addColumn('warehouse_name', 'varchar(255)', (col) => col.notNull())
    //.addIndex('warehouse_name_idx', ['warehouse_name'])
    .addColumn('address', 'text')
    .addColumn('max_volume', 'integer', (col) => col.notNull()) // см³
    .addCheckConstraint('max_volume_check', sql`max_volume > 0`)
    .addColumn('created_at', 'timestamptz', (col) => col.notNull().defaultTo(sql`now()`))
    .addColumn('updated_at', 'timestamptz', (col) => col.notNull().defaultTo(sql`now()`))
    .execute();

  await db.schema
    .createIndex('warehouse_name_idx')
    .on('warehouses')
    .columns(['warehouse_name'])
    .execute()

  // Таблица товаров
  await db.schema
    .createTable('products')
    .addColumn('id', 'uuid', (col) => col.primaryKey().defaultTo(sql`gen_random_uuid()`))
    .addColumn('product_name', 'varchar(255)', (col) => col.notNull())
    //.addIndex('product_name_idx', ['product_name'])
    .addColumn('description', 'text')
    .addColumn('price_minor', 'integer', (col) => col.notNull()) // копейки
    .addCheckConstraint('price_minor_check', sql`price_minor >= 0`)
    .addColumn('unit', 'varchar(50)', (col) => col.notNull())
    .addColumn('volume_per_unit', 'integer', (col) => col.notNull()) // см³
    .addCheckConstraint('volume_per_unit_check', sql`volume_per_unit > 0`)
    .addColumn('created_at', 'timestamptz', (col) => col.notNull().defaultTo(sql`now()`))
    .addColumn('updated_at', 'timestamptz', (col) => col.notNull().defaultTo(sql`now()`))
    .execute();

  await db.schema
    .createIndex('product_name_idx')
    .on('products')
    .columns(['product_name'])
    .execute()

  // Связка складов и товаров
  await db.schema
    .createTable('warehouse_products')
    .addColumn('warehouse_id', 'uuid', (col) => col.notNull().references('warehouses.id').onDelete('cascade'))
    .addColumn('product_id', 'uuid', (col) => col.notNull().references('products.id').onDelete('cascade'))
    .addColumn('quantity', 'integer', (col) => col.notNull().defaultTo(0))
    .addCheckConstraint('warehouse_products_quantity_check', sql`quantity >= 0`)
    .addPrimaryKeyConstraint('warehouse_products_pkey', ['warehouse_id', 'product_id'])
    .execute();

  // Таблица движений
  await db.schema
    .createTable('stock_movements')
    .addColumn('id', 'uuid', (col) => col.primaryKey().defaultTo(sql`gen_random_uuid()`))
    .addColumn('product_id', 'uuid', (col) => col.notNull().references('products.id').onDelete('restrict'))
    //.addIndex('product_id_idx', ['product_id'])
    .addColumn('warehouse_id', 'uuid', (col) => col.notNull().references('warehouses.id').onDelete('restrict'))
    //.addIndex('warehouse_id_idx', ['warehouse_id'])
    .addColumn('operation_type', sql`operation_type_enum`, (col) => col.notNull())
    .addColumn('quantity', 'integer', (col) => col.notNull())
    .addCheckConstraint('stock_movements_quantity_check', sql`quantity >= 0`)
    .addColumn('operation_date', 'timestamptz', (col) => col.notNull())
    //.addIndex('operation_date_idx', ['operation_date'])
    .addColumn('note', 'text')
    .addColumn('created_by', 'uuid', (col) => col.notNull().references('users.id').onDelete('restrict'))
    .addColumn('created_at', 'timestamptz', (col) => col.notNull().defaultTo(sql`now()`))
    .execute();

  await db.schema
    .createIndex('product_id_idx')
    .on('stock_movements')
    .columns(['product_id'])
    .execute()

  await db.schema
    .createIndex('warehouse_id_idx')
    .on('stock_movements')
    .columns(['warehouse_id'])
    .execute()

  await db.schema
    .createIndex('operation_date_idx')
    .on('stock_movements')
    .columns(['operation_date'])
    .execute()

  // Настройки склада
  // await db.schema
  // .createTable('warehouse_settings')
  // .addColumn('id', 'uuid', (col) => col.primaryKey().defaultTo(sql`gen_random_uuid()`))
  // .addColumn('warehouse_id', 'uuid', (col) => col.notNull().references('warehouses.id').onDelete('cascade'))
  // .addColumn('updated_at', 'timestamptz', (col) => col.defaultTo(sql`now()`))
  // .addUniqueConstraint('warehouse_settings_warehouse_id_unique', ['warehouse_id'])
  // .execute();
}

export async function down(db: Kysely<any>): Promise<void> {
  //await db.schema.dropTable('warehouse_settings').ifExists().execute();
  await db.schema.dropTable('stock_movements').ifExists().execute();
  await db.schema.dropTable('warehouse_products').ifExists().execute();
  await db.schema.dropTable('products').ifExists().execute();
  await db.schema.dropTable('warehouses').ifExists().execute();
  await db.schema.dropTable('users').ifExists().execute();
  await db.schema.dropType(['operation_type_enum', 'user_role_enum']).ifExists().execute()
}