import { Module } from '@nestjs/common';
import { SellerProductsService } from './seller_products.service';
import { SellerProductsController } from './seller_products.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SellerProduct } from './products.entity';
import { Seller } from 'src/seller/seller.entity';
import { CategoryProduct } from 'src/category_product/category.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SellerProduct, Seller, CategoryProduct])],
  controllers: [SellerProductsController],
  providers: [SellerProductsService],
})
export class SellerProductsModule {}
