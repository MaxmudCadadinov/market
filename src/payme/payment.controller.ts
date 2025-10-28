import { Body, Controller, HttpCode, Post, RawBodyRequest, Req } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { PAYMEDTO } from './paymeDTO';

@Controller('payment')
export class PaymentController {
    constructor(private readonly paymentService: PaymentService) { }

        @Post('/payme')
        @HttpCode(200)
        async payme(@Body() dto: PAYMEDTO) {
            console.log('PAYME DTO:', dto);
            return await this.paymentService.payme(dto)
        }

}