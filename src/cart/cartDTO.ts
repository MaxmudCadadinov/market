// create-cart.dto.ts
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsInt, Min, ValidateNested } from 'class-validator';

export class CreateCartDto {
  @ApiPropertyOptional()
  @IsInt()
  @Type(() => Number)
  productId: number;
  
  @ApiPropertyOptional()
  @IsInt()
  @Type(() => Number)
  @Min(1)
  quantity: number;
}

export class CreateManyCartDto {
  @ApiPropertyOptional({ type: [CreateCartDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateCartDto)
  items: CreateCartDto[];
}
