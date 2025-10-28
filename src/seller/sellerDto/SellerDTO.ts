import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, IsNumber } from 'class-validator';

export class CreateSellerDto {
  @ApiPropertyOptional()
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiPropertyOptional()
  @IsNotEmpty()
  @IsString()
  phone: string;

  @ApiPropertyOptional()
  @IsString()
  password: string

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  seller_comission?: number;
}

export class UpdateSellerDto extends PartialType(CreateSellerDto) {}

