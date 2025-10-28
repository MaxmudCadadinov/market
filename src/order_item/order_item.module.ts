import { Module } from '@nestjs/common';
import { OrderItemService } from './order_item.service';
import { OrderItemController } from './order_item.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderItem } from './order_item.entity';
import { Order } from 'src/order/order.entity';
import { Seller } from 'src/seller/seller.entity';
import { SellerProduct } from 'src/seller_products/products.entity';

@Module({
  controllers: [OrderItemController],
  providers: [OrderItemService],
  imports: [TypeOrmModule.forFeature([OrderItem, Order, Seller, SellerProduct])],
  exports: [OrderItemService]
})
export class OrderItemModule {}
