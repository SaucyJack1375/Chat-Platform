import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import * as Joi from 'joi';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { AdminModule } from './admin/admin.module';
import { MailModule } from './mail/mail.module';
import { WebhooksModule } from './webhooks/webhooks.module';
import { ArchiveModule } from './archive/archive.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        PORT: Joi.number().port().default(3001),
        CLIENT_ORIGIN: Joi.string().uri().default('http://localhost:5173'),
        ADMIN_ORIGIN: Joi.string().uri().default('http://localhost:5174'),
        ADMIN_OWNER_EMAIL: Joi.string()
          .email({ tlds: { allow: false } })
          .optional(),
        CHATWOOT_PLATFORM_TOKEN: Joi.string().optional(),
        CHATWOOT_API_TOKEN: Joi.string().optional(),
        CHATWOOT_WEBHOOK_SECRET: Joi.string().min(20).optional(),
        SMTP_HOST: Joi.string().default('localhost'),
        SMTP_PORT: Joi.number().port().default(1025),
        MAIL_FROM: Joi.string().default('Support <support@chat.local>'),
        ARCHIVE_ROOT: Joi.string().default('./archive-data'),
        CHATWOOT_ACCOUNT_ID: Joi.number().integer().positive().optional(),
        CHATWOOT_PUBLIC_URL: Joi.string()
          .uri()
          .default('http://localhost:3000'),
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
    AdminModule,
    MailModule,
    WebhooksModule,
    ArchiveModule,
  ],
})
export class AppModule {}
