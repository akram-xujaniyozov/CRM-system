import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsUUID } from 'class-validator';

export class AssignTaskDto {
  @ApiPropertyOptional({
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid',
    nullable: true,
    description: 'Employee ID. Send null to unassign the task.',
  })
  @IsOptional()
  @IsUUID()
  assignedToId?: string | null;
}
