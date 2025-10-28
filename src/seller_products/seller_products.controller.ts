import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { SellerProductsService } from './seller_products.service';
import { CreateSellerProductDto, UpdateSellerProductDto } from './seller_productDTO';
import { JwtAuthGuard } from 'src/Guards/jwt-auth.guard';
import { RolesGuard } from 'src/Guards/roles.guard';
import { Roles } from 'src/Guards/roles.decorator';

@Controller('seller-products')
export class SellerProductsController {
  constructor(private readonly sellerProductsService: SellerProductsService) { }
  
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('seller')
  @UseGuards(JwtAuthGuard)
  @Post('/add_product')
  async add(@Body()dto: CreateSellerProductDto, @Req() req: Request) {
    const seller_id = (req as any).user.user_id
    return await this.sellerProductsService.create(dto, seller_id)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('seller')
  @Patch('/update_product/:id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateSellerProductDto, @Req() req: Request) {
    const seller_id = (req as any).user.user_id
    return await this.sellerProductsService.update(id, dto, seller_id)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('seller')
  @Get('/get_all_products')
  async get_all(@Req() req: number) {
    const user_id = (req as any).user.user_id
    return await this.sellerProductsService.get_all_products(user_id)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('seller')
  @Get('/get_by_id/:id')
  async get_id(@Param('id', ParseIntPipe) id: number, @Req() req: Request ) {
    const user_id = (req as any).user.user_id
    return await this.sellerProductsService.get_by_id(id, user_id)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('seller')
  @Delete('/delete_product/:id')
  async delete(@Param('id', ParseIntPipe)id: number, @Req() req: Request) {
    const user_id = (req as any).user.user_id
    return await this.sellerProductsService.delete(id, user_id)
  }


}
