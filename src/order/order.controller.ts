import { Body, Controller, Get, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { OrderService } from './order.service';
import { CreateOrderDto } from './orderDTO';
import { JwtAuthGuard } from 'src/Guards/jwt-auth.guard';
import { Roles } from 'src/Guards/roles.decorator';
import { RolesGuard } from 'src/Guards/roles.guard';

@Controller('order')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('client')
  @Post('add_order')
  async add_order(@Body()dto: CreateOrderDto, @Req()req: Request){
    console.log('dto')
    const user = (req as any).user.user_id
    return await this.orderService.add_order(dto, user)
  }

  @Get('all_orders')
  async get_all_orders(){
    return await this.orderService.get_all_orders()
  }

  
  
}
