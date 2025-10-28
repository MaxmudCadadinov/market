import { Module } from '@nestjs/common';
import { PickupService } from './pickup.service';
import { PickupController } from './pickup.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from 'src/order/order.entity';
import { Pickup } from './pickup.entity';
import { Seller } from 'src/seller/seller.entity';
import { Client } from 'src/clients/clients.entity';
import { OrderItem } from 'src/order_item/order_item.entity';

@Module({
  controllers: [PickupController],
  providers: [PickupService],
  imports: [TypeOrmModule.forFeature([Order, Pickup, Client, Seller, OrderItem])],
  exports: [PickupService]
})
export class PickupModule {}
