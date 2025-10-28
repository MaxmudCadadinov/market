import { Module } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { PaymentController } from './payment.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from 'src/order/order.entity';
import { Client } from 'src/clients/clients.entity';
import { SellerProduct } from 'src/seller_products/products.entity';
import { Seller } from 'src/seller/seller.entity';
import { User } from 'src/user/user.entity';
import { Transaction } from './trunsaction.entity';
import { PickupModule } from 'src/pickup/pickup.module';
import { DeliveresModule } from 'src/deliveres/deliveres.module';

@Module({
  controllers: [PaymentController],
  providers: [PaymentService],
  imports: [TypeOrmModule.forFeature([Client, Order, Transaction]), PickupModule, DeliveresModule],
  exports: [PaymentService]
})
export class PaymentModule {}
