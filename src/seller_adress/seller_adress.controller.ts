import { Controller } from '@nestjs/common';
import { SellerAdressService } from './seller_adress.service';

@Controller('seller-adress')
export class SellerAdressController {
  constructor(private readonly sellerAdressService: SellerAdressService) {}
}
