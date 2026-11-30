import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import * as Joi from 'joi';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        PORT: Joi.number().port().default(3001),
        CLIENT_ORIGIN: Joi.string().uri().default('http://localhost:5173'),
        NODE_ENV: Joi.string()
          .valid('development', 'test', 'production')
          .default('development'),
        DATABASE_URL: Joi.string().uri().required(),
        CHATWOOT_URL: Joi.string().uri().required(),
        CHATWOOT_HMAC_KEY: Joi.string().required(),
        JWT_SECRET: Joi.string().min(32).required(),
      }),
    }),
    AuthModule,
    UsersModule,
  ],
})
export class AppModule {}
