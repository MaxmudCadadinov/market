// create-category-product.dto.ts
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateCategoryProductDto {
  @ApiPropertyOptional()
  @IsString()
  category_product: string;


}

export class UpdateCategoryProductDto {
  @ApiPropertyOptional()
  @IsString()
  category_product: string;


}
