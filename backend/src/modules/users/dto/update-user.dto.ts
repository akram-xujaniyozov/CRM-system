import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsIn, IsOptional } from 'class-validator';

import { CreateUserDto } from './create-user.dto.js';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @ApiPropertyOptional({
    enum: ['ADMIN', 'MANAGER', 'EMPLOYEE'],
    example: 'MANAGER',
  })
  @IsOptional()
  @IsIn(['ADMIN', 'MANAGER', 'EMPLOYEE'])
  role?: 'ADMIN' | 'MANAGER' | 'EMPLOYEE';
}
