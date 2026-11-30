import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsDefined,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';

class EventIdDto {
  @IsInt()
  @Min(1)
  @Max(2147483647)
  id!: number;
}

class SenderDto extends EventIdDto {
  @IsOptional()
  @IsString()
  type?: string;
}

export class MessageEventDto extends EventIdDto {
  @IsIn(['message_created'])
  event!: string;

  @IsIn(['incoming', 'outgoing', 'activity', 'template'])
  message_type!: string;

  @IsBoolean()
  private!: boolean;

  @IsDefined()
  @ValidateNested()
  @Type(() => EventIdDto)
  account!: EventIdDto;

  @IsDefined()
  @ValidateNested()
  @Type(() => EventIdDto)
  conversation!: EventIdDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SenderDto)
  sender?: SenderDto;
}
