import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from '@nestjs/typeorm';
// import { Offering } from '../../features/offerings/infra/typeorm/entities/offerings.entity';

@Injectable()
export class TypeOrmConfigService implements TypeOrmOptionsFactory {
  private readonly logger = new Logger(TypeOrmConfigService.name);

  constructor(private configService: ConfigService) {}

  createTypeOrmOptions(): TypeOrmModuleOptions | Promise<TypeOrmModuleOptions> {
    const migrationsRun = JSON.parse(
      this.configService.get<string>('MIGRATIONS_RUN', 'false'),
    ) as boolean;

    const options: TypeOrmModuleOptions = {
      type: 'mysql',
      synchronize: JSON.parse(
        this.configService.get<string>('DB_SYNCHRONIZE', 'false'),
      ) as boolean,
      autoLoadEntities: true,
      migrationsRun: migrationsRun,
      migrations: migrationsRun ? [__dirname + '/migrations/*{.js,.ts}'] : [],
      entities: [
        // Offering,
      ],
    };

    // Set database connection details
    Object.assign(options, {
      database: this.configService.get<string>('DB_DATABASE', 'omg_db'),
      username: this.configService.get<string>('DB_USERNAME', 'root'),
      password: this.configService.get<string>('DB_PASSWORD', 'password'),
      port: this.configService.get<number>('DB_PORT', 3306),
      host: this.configService.get<string>('DB_HOST', 'localhost'),
      logging: process.env.NODE_ENV === 'development',
    });

    // Add SSL for production
    if (process.env.NODE_ENV === 'production') {
      Object.assign(options, {
        ssl: {
          rejectUnauthorized: false,
        },
      });
    }

    this.logger.log(
      `Using db options: ${JSON.stringify({
        ...options,
        password: '***',
      })}`,
    );

    return options;
  }
}
