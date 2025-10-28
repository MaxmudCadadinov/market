import { Module } from '@nestjs/common';
import { CartService } from './cart.service';
import { CartController } from './cart.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cart } from './cart.entity';
import { SellerProduct } from 'src/seller_products/products.entity';
import { Client } from 'src/clients/clients.entity';

@Module({
  controllers: [CartController],
  providers: [CartService],
  imports: [TypeOrmModule.forFeature([Cart, SellerProduct, Client])]
})
export class CartModule {}
