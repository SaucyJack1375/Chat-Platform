import { IsBoolean, IsEmail, IsString, MaxLength, MinLength } from 'class-validator';
import { optional, default as Default } from 'joi';

export class LoginDto {
  @IsEmail()
  @MaxLength(320)
  email!: string;

  @IsString()
  @MinLength(1)
  @MaxLength(1024)
  password!: string;

  // by default it is false, so if not provided it will be treated as false
  @IsBoolean()
  trustPC?: boolean = false;
}
