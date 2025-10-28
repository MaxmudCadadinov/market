import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, MinLength } from 'class-validator';
import { STATUS_DELIVERY_MAN } from 'src/enums'; 

export class CreateDeliveryManDto {
  @ApiPropertyOptional()
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional()
  @IsString()
  @MinLength(6)
  password: string;

  @ApiPropertyOptional()
  @IsString()
  @IsNotEmpty()
  phone: string;

}

export class UpdateDeliveryManDto extends PartialType(CreateDeliveryManDto) {}
