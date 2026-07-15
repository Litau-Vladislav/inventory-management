import { Injectable, Inject, ConflictException } from '@nestjs/common';
import { Kysely } from 'kysely';
import { DB } from '../database/database.types';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(@Inject(Kysely) private db: Kysely<DB>) {}

  async findByEmail(email: string) {
    return this.db
      .selectFrom('users')
      .select(['id', 'email', 'password_hash', 'role', 'created_at', 'updated_at'])
      .where('email', '=', email)
      .executeTakeFirst();
  }

  async findById(id: string) {
    return this.db
      .selectFrom('users')
      .select(['id', 'email', 'role', 'created_at', 'updated_at'])
      .where('id', '=', id)
      .executeTakeFirst();
  }

  // Создать нового пользователя
  async create(dto: CreateUserDto, passwordHash: string) {
    try {
      const created = await this.db
        .insertInto('users')
        .values({
          email: dto.email,
          password_hash: passwordHash,
          role: dto.role,
        })
        .returning(['id', 'email', 'role', 'created_at'])
        .executeTakeFirstOrThrow();

      return created;
    } catch (err: any) {
      if (err.code === '23505' && err.constraint === 'users_email_key') {
        throw new ConflictException('User with this email already exists');
      }
      throw err;
    }
  }

  async findAll() {
  return this.db
    .selectFrom('users')
    .select(['id', 'email', 'role', 'created_at', 'updated_at'])
    .execute();
}


}