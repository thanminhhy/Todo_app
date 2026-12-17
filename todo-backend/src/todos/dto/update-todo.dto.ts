import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class UpdateTodoDTO {
  @IsString()
  @IsOptional()
  title: string;

  @IsBoolean()
  @IsOptional()
  isDone: boolean;
}
