import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SellerModule } from './seller/seller.module';
import { CategoryProductModule } from './category_product/category_product.module';
import { SellerProductsModule } from './seller_products/seller_products.module';
import { ClientsModule } from './clients/clients.module';
import { PermissionsModule } from './permissions/permissions.module';
import { UserModule } from './user/user.module';
import { OrderModule } from './order/order.module';
import { CartModule } from './cart/cart.module';
import { RewiewsModule } from './rewiews/rewiews.module';
import { OrderItemModule } from './order_item/order_item.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cart } from './cart/cart.entity';
import { CategoryProduct } from './category_product/category.entity';
import { Client } from './clients/clients.entity';
import { Order } from './order/order.entity';
import { OrderItem } from './order_item/order_item.entity';
import { Permission } from './permissions/permissions.entity';
import { Review } from './rewiews/rewiews.entity';
import { Seller } from './seller/seller.entity';
import { SellerProduct } from './seller_products/products.entity';
import { User } from './user/user.entity';
import { JobModule } from './job/job.module';
import { Job } from './job/job.entity';
import { PaymentModule } from './payme/payment.module';
import { DeliveryManModule } from './delivery_man/delivery_man.module';
import { DeliveresModule } from './deliveres/deliveres.module';
import { ConfigModule } from '@nestjs/config';
import { PickupModule } from './pickup/pickup.module';
import { SellerAdressModule } from './seller_adress/seller_adress.module';
import { Pickup } from './pickup/pickup.entity';
import { Deliveres } from './deliveres/deliveres.entity';
import { Delivery_man } from './delivery_man/delivery_man.entity';
import { Transaction } from './payme/trunsaction.entity';
import { SellerAdress } from './seller_adress/seller_adress.entity';
import { LoginModule } from './login/login.module';
import { ClicModule } from './clic/clic.module';

@Module({
  imports: [
    ConfigModule.forRoot({isGlobal: true,}),
    TypeOrmModule.forRoot({
       type: 'mysql',
      host: 'localhost',       // или IP твоей базы
      port: 3306,
      username: 'root',        // логин MySQL
      password: '5588',            // пароль MySQL (если есть)
      database: 'market', // название твоей базы
      entities: [Cart, Job, CategoryProduct, Client, Order, OrderItem, Permission, Review, Seller, SellerProduct, User, Pickup, Deliveres, Delivery_man,
        Transaction, SellerAdress
       ],
      synchronize: true,       // ⚠️ только для dev (создаёт таблицы автоматически)
    }),
    SellerModule, CategoryProductModule, SellerProductsModule, ClientsModule, PermissionsModule, UserModule, OrderModule, CartModule, RewiewsModule, OrderItemModule, JobModule, PaymentModule, DeliveryManModule, DeliveresModule, PickupModule, SellerAdressModule, LoginModule, ClicModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
