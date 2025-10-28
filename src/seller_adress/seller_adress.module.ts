import { Module } from '@nestjs/common';
import { SellerAdressService } from './seller_adress.service';
import { SellerAdressController } from './seller_adress.controller';

@Module({
  controllers: [SellerAdressController],
  providers: [SellerAdressService],
})
export class SellerAdressModule {}
