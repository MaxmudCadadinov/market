import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { DeliveresService } from './deliveres.service';
import { CreateDeliveresDto, FilterDeliveresDto } from './deliveryDTO';
import { JwtAuthGuard } from 'src/Guards/jwt-auth.guard';
import { RolesGuard } from 'src/Guards/roles.guard';
import { Roles } from 'src/Guards/roles.decorator';

@Controller('deliveres')
export class DeliveresController {
  constructor(private readonly deliveresService: DeliveresService) { }


  @Post('add_delivery')
  async add(@Body()dto: CreateDeliveresDto, @Req() req: Request) {
    const user = (req as any).user.user_id
    return await this.deliveresService.add(dto, user)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('delivery_man')
  @Patch('/add_delivery_man_to_delivery/:id')
  async add_to_delivery(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    const user = (req as any).user.user_id
    return await this.deliveresService.add_delivery_man_to_delivery(id, user)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('delivery_man')
  @Patch('/delivered/:id')
  async delivered(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    const user = (req as any).user.user_id
    return await this.deliveresService.delivered(id, user)
  }

  
  @Post('/canselled_delivery_by_courier/:id')
  async canselled_delivery_by_courier(@Req() req: Request, @Param('id', ParseIntPipe) id: number) {
    const courier = (req as any).user.user_id
    return await this.deliveresService.cancelled_delivery_by_man(id, courier)

}

@Post('/canselled_delivery_by_admin/:id')
async canselled_delivery_by_admin(@Req() req: Request, @Param('id', ParseIntPipe) id: number){
  const admin = (req as any).user.user_id
  return await this.deliveresService.canselled_delivery_by_admin(id, admin)
}

@Get('/get_all_deliveries')
async get_all_deliveries(@Body() dto: FilterDeliveresDto) {
  return await this.deliveresService.get_all(dto)
}

@Get('/get_delivery_by_id/:id')
async get_delivery_by_id(@Param('id', ParseIntPipe) id: number){
  return await this.deliveresService.get_by_id(id)  

}
}
