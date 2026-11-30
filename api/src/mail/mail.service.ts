import {
  BadGatewayException,
  Injectable,
  Logger,
  OnModuleDestroy,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer, { type Transporter } from 'nodemailer';

@Injectable()
export class MailService implements OnModuleDestroy {
  private readonly logger = new Logger(MailService.name);
  private readonly transport: Transporter;

  constructor(private readonly config: ConfigService) {
    this.transport = nodemailer.createTransport({
      host: config.getOrThrow<string>('SMTP_HOST'),
      port: config.getOrThrow<number>('SMTP_PORT'),
      secure: false,
      ignoreTLS: true,
      connectionTimeout: 4000,
      greetingTimeout: 4000,
      socketTimeout: 4000,
    });
  }

  async notifyOffline(to: string) {
    try {
      await this.transport.sendMail({
        from: this.config.getOrThrow<string>('MAIL_FROM'),
        to,
        subject: 'You have a new support message',
        text: `You have a new support message. Sign in to your account to read it:\n${this.config.getOrThrow<string>('CLIENT_ORIGIN')}/login\n\nFor your privacy, message content is not included in this email.`,
        disableFileAccess: true,
        disableUrlAccess: true,
      });
    } catch (error: unknown) {
      if (error instanceof Error) {
        this.logger.error(
          'SMTP delivery failed; no message content or recipient was logged',
        );
        throw new BadGatewayException('Notification email delivery failed');
      }
      throw error;
    }
  }

  onModuleDestroy() {
    this.transport.close();
  }
}
