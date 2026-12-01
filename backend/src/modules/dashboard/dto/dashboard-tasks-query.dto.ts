import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn } from 'class-validator';

export class DashboardTasksQueryDto {
  @ApiPropertyOptional({
    enum: ['recent', 'overdue'],
    default: 'recent',
    example: 'overdue',
  })
  @IsIn(['recent', 'overdue'])
  type: 'recent' | 'overdue' = 'recent';
}
