import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './order.entity';
import { Client } from 'src/clients/clients.entity';
import { SellerProduct } from 'src/seller_products/products.entity';
import { Seller } from 'src/seller/seller.entity';
import { User } from 'src/user/user.entity';
import { PaymentModule } from 'src/payme/payment.module';
import { OrderItemModule } from 'src/order_item/order_item.module';
import { DeliveresModule } from 'src/deliveres/deliveres.module';
import { PickupModule } from 'src/pickup/pickup.module';
import { ClicModule } from 'src/clic/clic.module';

@Module({
  imports: [TypeOrmModule.forFeature([Order, Client, SellerProduct, Seller]),
    DeliveresModule,
    PaymentModule,
    OrderItemModule,
    PickupModule,
    ClicModule],
  controllers: [OrderController],
  providers: [OrderService],
})
export class OrderModule { }
