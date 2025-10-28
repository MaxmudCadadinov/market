import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsDateString, IsEnum, IsString, IsNumber } from 'class-validator';
import { Delivery_method, Delivery_status } from 'src/enums';

export class CreateDeliveresDto {

  @IsString()
  @ApiPropertyOptional()
  delivered_adress: string

  @IsNumber()
  @Type(() => Number)
  @ApiPropertyOptional()
  order_id: number 

}

export class FilterDeliveresDto{
  @IsEnum(Delivery_status)
  @ApiPropertyOptional({enum: Delivery_status})
  @IsOptional()
  delivery_status?: Delivery_status
}





