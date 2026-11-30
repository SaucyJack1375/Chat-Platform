import { IsBoolean, IsInt, Min } from 'class-validator';

export class CreateAgentDto {
  @IsInt()
  @Min(1)
  userId!: number;
}

export class ChatEnabledDto {
  @IsBoolean()
  chatEnabled!: boolean;
}
