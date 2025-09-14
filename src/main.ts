import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger(bootstrap.name);
  const config = app.get<ConfigService>(ConfigService);
  const appConfig = config.get('app') as {
    cors: any;
  };

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.enableCors(appConfig.cors);
  const port = config.get<number>('port') ?? 3000;

  await app.listen(port);
  logger.log(`🚀 Application is running on: http://localhost:${port}`);
}
void bootstrap().catch((error) => {
  console.error('Application failed to start', error);
  process.exit(1);
});
