import { IsIn } from 'class-validator';

export class DashboardTasksQueryDto {
  @IsIn(['recent', 'overdue'])
  type: 'recent' | 'overdue' = 'recent';
}
