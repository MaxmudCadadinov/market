import { Module } from '@nestjs/common';
import { DeliveresService } from './deliveres.service';
import { DeliveresController } from './deliveres.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Deliveres } from './deliveres.entity';
import { Order } from 'src/order/order.entity';
import { Delivery_man } from 'src/delivery_man/delivery_man.entity';
import { User } from 'src/user/user.entity';
import { OrderItem } from 'src/order_item/order_item.entity';
import { Client } from 'src/clients/clients.entity';
import { Seller } from 'src/seller/seller.entity';

@Module({
  controllers: [DeliveresController],
  providers: [DeliveresService],
  imports: [TypeOrmModule.forFeature([Deliveres, Order, Delivery_man, User, OrderItem, Client, Seller])],
  exports: [DeliveresService]
})
export class DeliveresModule {}
