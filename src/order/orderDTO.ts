import { IsInt, IsOptional, IsEnum, IsNumber, IsArray, ValidateNested, IsString, } from 'class-validator';
import { Type } from 'class-transformer';
import { Payment_method, Delivery_method, PaymentClient } from 'src/enums';
import { CreateOrderItemDto } from 'src/order_item/order_itemsDTO';
import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';

export class CreateOrderDto {

    @ApiPropertyOptional()
    @IsEnum({enum: Delivery_method})
    delivery_method: Delivery_method;

    @ApiPropertyOptional()
    @IsEnum({enum: Payment_method})
    payment_method: Payment_method

    @ApiPropertyOptional()
    @IsEnum({enum: PaymentClient})
    payment_client: PaymentClient

    @ApiPropertyOptional()
    @IsString()
    adress_delivery: string

    @ApiPropertyOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateOrderItemDto)
    order_items: CreateOrderItemDto[];
}

export class UpdateOrderDto extends PartialType(CreateOrderDto) {}
