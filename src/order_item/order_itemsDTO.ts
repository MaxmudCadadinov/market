import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsNumber, IsString } from 'class-validator';

export class CreateOrderItemDto {
    @ApiPropertyOptional()
    @IsInt()
    @Type(() => Number)
    product_id: number;

    @ApiPropertyOptional()
    @Type(() => Number)
    @IsInt()
    seller_id: number

    @ApiPropertyOptional()
    @Type(() => Number)
    @IsInt()
    quantity: number;

}


export class UpdateOrderItemsDto extends PartialType(CreateOrderItemDto) {}
