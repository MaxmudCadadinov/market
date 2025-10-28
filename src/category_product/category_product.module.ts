import { Module } from '@nestjs/common';
import { CategoryProductService } from './category_product.service';
import { CategoryProductController } from './category_product.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoryProduct } from './category.entity';
import { User } from 'src/user/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CategoryProduct, User])],
  controllers: [CategoryProductController],
  providers: [CategoryProductService],
})
export class CategoryProductModule {}
