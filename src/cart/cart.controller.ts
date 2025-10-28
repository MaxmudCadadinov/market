import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { CartService } from './cart.service';
import { CreateCartDto, CreateManyCartDto } from './cartDTO';
import { JwtAuthGuard } from 'src/Guards/jwt-auth.guard';
import { RolesGuard } from 'src/Guards/roles.guard';
import { Roles } from 'src/Guards/roles.decorator';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) { }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('client')
  @Post('/add_cart')
  async add_cart(@Body() dto: CreateManyCartDto, @Req() req: Request) {
    const client_id = (req as any).user.user_id
    return await this.cartService.add_cart(dto, client_id)  
  }///////////////////////////

  @Patch('/update_cart/:id')
  async update_cart(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateCartDto) {
    return await this.cartService.update(dto, id)
  }

  @Get('all_carts')
  async all_cart(@Req() req: Request) {
    const client_id = (req as any).user.user_id
    return await this.cartService.all_cart(client_id)
  }

  @Get('get_by_id/:id')
  async get_by_id(@Param('id', ParseIntPipe) id: number) {
    return await this.cartService.cart_by_id(id)
  }

  @Delete('cart_delete/:id')
  async delete_cart(@Param('id', ParseIntPipe) id: number) {
    return await this.cartService.delete(id)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('client')
  @Get('/get_cart_me')
  async get_me(@Req() req: Request) {
    const client_id = (req as any).user.user_id
    return await this.cartService.get_by_me(client_id)
  }
}
