import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsPhoneNumber, IsString, Length } from 'class-validator';

export class CreateUserDto {
  @ApiPropertyOptional()
  @IsString()
  @Length(2, 255)
  name: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  @Type(() => Number)
  permission_id?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  @Type(() => Number)
  job_id?: number;

  @ApiPropertyOptional()
  @IsString()
  @Length(9, 15)
  phone: string;

  @ApiPropertyOptional()
  @IsString()
  password: string
}


export class UpdateUserDto extends PartialType(CreateUserDto) {}


