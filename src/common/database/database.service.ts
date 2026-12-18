import { inject, injectable } from 'inversify';
import { PrismaPg } from '@prisma/adapter-pg';
import { DITypes } from '../../DI.types.js';
import type { IConfigService } from '../config/config.service.types.js';
import { PrismaClient } from '../../generated/prisma/client.js';
import type { ILog } from '../logger/logger.types.js';

@injectable()
export class DatabaseService {
  client: PrismaClient;

  constructor(
    @inject(DITypes.ILog) private logger: ILog,
    @inject(DITypes.IConfigService) configService: IConfigService,
  ) {
    const connectionString = configService.get('DATABASE_URL');
    if (!connectionString) {
      throw new Error('DATABASE_URL is required');
    }
    const adapter = new PrismaPg({ connectionString, connectionTimeoutMillis: 5000 });
    this.client = new PrismaClient({ adapter });
  }

  async connect() {
    try {
      await this.client.$connect();
      this.logger.info(`[DatabaseService] : Успешное подключение к бд`);
    } catch (e) {
      if (e instanceof Error) {
        this.logger.error(`[DatabaseService] : Ошибка подключения к бд: ${e.message}`);
      }
    }
  }

  async disconnect() {
    await this.client.$disconnect();
  }
}
