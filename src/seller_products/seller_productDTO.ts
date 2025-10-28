import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateSellerProductDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  product_name: string;

  @ApiPropertyOptional()
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  remainder?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  product_price?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  @Type(() => Number)
  seller_id: number; // ID продавца (Seller)

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  @Type(() => Number)
  category_id: number; // ID категории (CategoryProduct)

  @ApiPropertyOptional()
  @IsInt()
  @Type(() => Number)
  product_reviews: number

}


export class UpdateSellerProductDto extends PartialType(CreateSellerProductDto) {}

