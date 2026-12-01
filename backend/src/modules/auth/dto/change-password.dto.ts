import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class ChangePasswordDto {
  @ApiProperty({
    example: 'OldPassword123',
    format: 'password',
  })
  @IsString()
  @MinLength(8)
  @MaxLength(128)
  currentPassword: string;

  @ApiProperty({
    example: 'NewPassword123',
    format: 'password',
  })
  @IsString()
  @MinLength(8)
  @MaxLength(128)
  newPassword: string;
}
