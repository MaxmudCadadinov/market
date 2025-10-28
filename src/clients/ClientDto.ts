import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsString, IsOptional, IsPhoneNumber } from 'class-validator';

export class CreateClientDto {
  @ApiPropertyOptional()
  @IsString()
  name: string;

  @IsPhoneNumber('UZ') // если у тебя Узбекистан, иначе можно просто @IsString()
  @ApiPropertyOptional()
  phone: string;

  @ApiPropertyOptional()
  @IsString()
  password: string

}

export class UpdateClientDto extends PartialType(CreateClientDto) {}
