import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  MinLength,
} from 'class-validator';

import { TaskPriority } from '../../../generated/prisma/client.js';
export class CreateTaskDto {
  @IsString()
  @MinLength(2)
  @MaxLength(200)
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsUUID()
  clientId: string;

  @IsOptional()
  @IsUUID()
  assignedToId?: string;

  @IsEnum(TaskPriority)
  priority: TaskPriority = TaskPriority.MEDIUM;

  @IsDateString()
  dueDate: string;
}
