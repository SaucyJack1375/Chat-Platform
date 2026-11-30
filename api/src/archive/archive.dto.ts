import { Type } from 'class-transformer';
import { IsIn, IsInt, Max, Min } from 'class-validator';

export class FileQueryDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(2147483647)
  conversationId!: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(10000)
  page = 1;
}

export class ArchiveFileDto {
  @IsInt()
  @Min(1)
  @Max(2147483647)
  conversationId!: number;

  @IsInt()
  @Min(1)
  @Max(2147483647)
  attachmentId!: number;

  @IsIn(['general', 'cases'])
  destination!: 'general' | 'cases';
}
