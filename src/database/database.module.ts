import { Global, Module } from '@nestjs/common';
import { databaseProvider, KYSELY_CONNECTION } from './database.provider.js';

@Global()
@Module({
  providers: [databaseProvider],
  exports: [databaseProvider],
})
export class DatabaseModule {}