import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export function withRetry(options: TypeOrmModuleOptions): TypeOrmModuleOptions {
  return {
    ...options,
    retryAttempts: 10,       // probeer 10 keer opnieuw
    retryDelay: 3000,        // wacht 3 seconden tussen pogingen
  };
}