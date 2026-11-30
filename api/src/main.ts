import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { rawBody: true });
  app.enableCors({
    origin: [
      app.get(ConfigService).getOrThrow<string>('CLIENT_ORIGIN'),
      app.get(ConfigService).getOrThrow<string>('ADMIN_ORIGIN'),
    ],
    credentials: true,
  });
  app.use(cookieParser());
  await app.listen(app.get(ConfigService).getOrThrow<number>('PORT'));
}
void bootstrap();
