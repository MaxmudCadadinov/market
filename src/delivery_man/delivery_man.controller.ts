import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { DeliveryManService } from './delivery_man.service';
import { CreateDeliveresDto } from 'src/deliveres/deliveryDTO';
import { CreateDeliveryManDto, UpdateDeliveryManDto } from './delivery_manDTO';
import { JwtAuthGuard } from 'src/Guards/jwt-auth.guard';
import { RolesGuard } from 'src/Guards/roles.guard';
import { Roles } from 'src/Guards/roles.decorator';

@Controller('delivery-man')
export class DeliveryManController {
  constructor(private readonly deliveryManService: DeliveryManService) { }


  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'moderator')
  @Post('add_delivery')
  async add(@Body() dto: CreateDeliveryManDto) {
    return await this.deliveryManService.add(dto)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'moderator')
  @Get('/all_man')
  async all() {
    return await this.deliveryManService.all()
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'moderator')
  @Get('/get_by_id/:id')
  async get_by_id(@Param('id', ParseIntPipe) id: number) {
    return await this.deliveryManService.get_by_id(id)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'moderator')
  @Patch('/update_man/:id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateDeliveryManDto) {
    return await this.deliveryManService.update(id, dto)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'moderator')
  @Delete('/delete_man/:id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return await this.deliveryManService.delete(id)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('courier')
  @Get('get_courier_me')
  async get_me(@Req() req: Request) {
    const courer = (req as any).user.user_id
    return await this.deliveryManService.get_me(courer)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('courier')
  @Get('update_courier_me')
  async update_me(@Req() req: Request, dto: UpdateDeliveryManDto) {
    const courier = (req as any).user.user_id
    return await this.deliveryManService.update_me(courier, dto)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('courier')
  @Get('delete_courier_me')
  async delete_me(@Req() req: Request){
    const courier = (req as any).user.user_id
    return await this.deliveryManService.delete_me(courier)
  }

}
