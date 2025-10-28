import { Module } from '@nestjs/common';
import { SellerService } from './seller.service';
import { SellerController } from './seller.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Seller } from './seller.entity';
import { User } from 'src/user/user.entity';
import { Permission } from 'src/permissions/permissions.entity';

@Module({
  controllers: [SellerController],
  providers: [SellerService],
  imports: [TypeOrmModule.forFeature([Seller, User, Permission])]
})
export class SellerModule {}
