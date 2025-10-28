import { Controller, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { PickupService } from './pickup.service';
import { CreateDeliveresDto } from 'src/deliveres/deliveryDTO';
import { JwtAuthGuard } from 'src/Guards/jwt-auth.guard';
import { Roles } from 'src/Guards/roles.decorator';
import { RolesGuard } from 'src/Guards/roles.guard';

@Controller('pickup')
export class PickupController {
  constructor(private readonly pickupService: PickupService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('client')
  @Post('add_pickup')
  async add(dto: CreateDeliveresDto){
    return await this.pickupService.add(dto)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('client')
  @Post('take_pickup/:id')
  async take_pickup(@Param('id', ParseIntPipe) id: number, @Req() req: Request){
    const client = (req as any).user.user_id
    return await this.pickupService.take_pickup( client, id)
  }
}
