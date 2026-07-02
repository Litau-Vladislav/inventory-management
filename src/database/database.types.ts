// интерфейсы таблиц
import { ColumnType, Generated, Selectable, Insertable, Updateable } from 'kysely';

export interface UsersTable {
  id: Generated<string>;
  email: string;
  password_hash: string;
  role: 'admin' | 'warehouse' | 'accounting';
  created_at: ColumnType<Date, string | undefined, never>;
  updated_at: ColumnType<Date, string | undefined, never>;
}

export interface ProductsTable {
  id: Generated<string>;
  name: string;
  description: string | null;
  price: number;
  quantity: number;
  unit: string;
  created_at: ColumnType<Date, string | undefined, never>;
  updated_at: ColumnType<Date, string | undefined, never>;
}

export interface StockMovementsTable {
  id: Generated<string>;
  product_id: string;
  type: 'income' | 'outcome';
  quantity: number;
  date: Date;
  note: string | null;
  created_by: string;
  created_at: ColumnType<Date, string | undefined, never>;
}

export interface WarehouseSettingsTable {
  id: Generated<string>;
  capacity: number;
  updated_at: ColumnType<Date, string | undefined, never>;
}

export interface Database {
  users: UsersTable;
  products: ProductsTable;
  stock_movements: StockMovementsTable;
  warehouse_settings: WarehouseSettingsTable;
}

export type User = Selectable<UsersTable>;
export type NewUser = Insertable<UsersTable>;
export type UserUpdate = Updateable<UsersTable>;

export type Product = Selectable<ProductsTable>;
export type NewProduct = Insertable<ProductsTable>;
export type ProductUpdate = Updateable<ProductsTable>;

export type StockMovement = Selectable<StockMovementsTable>;
export type NewStockMovement = Insertable<StockMovementsTable>;
export type StockMovementUpdate = Updateable<StockMovementsTable>;

export type WarehouseSetting = Selectable<WarehouseSettingsTable>;
export type NewWarehouseSetting = Insertable<WarehouseSettingsTable>;
export type WarehouseSettingUpdate = Updateable<WarehouseSettingsTable>;