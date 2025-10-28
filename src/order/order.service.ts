import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Order } from './order.entity';
import { Repository } from 'typeorm';
import { CreateOrderDto, UpdateOrderDto } from './orderDTO';
import { Client } from 'src/clients/clients.entity';
import { OrderItemService } from 'src/order_item/order_item.service';
import { SellerProduct } from 'src/seller_products/products.entity';
import { Seller } from 'src/seller/seller.entity';
import { Deliveres } from 'src/deliveres/deliveres.entity';
import { DeliveresService } from 'src/deliveres/deliveres.service';
import { Delivery_method, Delivery_status, Payment_method, STATUS_PAY } from 'src/enums';
import { PaymentService } from 'src/payme/payment.service';
import { CreateDeliveresDto } from 'src/deliveres/deliveryDTO';
import { User } from 'src/user/user.entity';
import { OrderItem } from 'src/order_item/order_item.entity';
import { Pickup } from 'src/pickup/pickup.entity';
import { PickupService } from 'src/pickup/pickup.service';
import { ClicService } from 'src/clic/clic.service';

@Injectable()
export class OrderService {
    constructor(

        private readonly paymentService: PaymentService,
        private readonly orderItemService: OrderItemService,
        @InjectRepository(Order)
        private readonly orderEntity: Repository<Order>,
        @InjectRepository(Client)
        private readonly clientEntity: Repository<Client>,
        @InjectRepository(SellerProduct)
        private readonly productEntity: Repository<SellerProduct>,
        @InjectRepository(Seller)
        private readonly sellerEntity: Repository<Seller>,
        private readonly deliveryService: DeliveresService,
        private readonly pickupService: PickupService,
        private readonly clicService: ClicService


    ) { }

    async add_order(dto: CreateOrderDto, client_id) {
        let total_amount = 0
        console.log(dto)
        if (dto.order_items.length === 0) { throw new NotFoundException('order items not have') }
        for (let i of dto.order_items) {
            const product = await this.productEntity.findOne({ where: { id: Number(i.product_id), seller: { id: Number(i.seller_id) } } })
            if (!product || product.remainder < i.quantity) { throw new BadRequestException('product not found or much quantity') }
            total_amount += product.product_price * i.quantity
            const seller = await this.sellerEntity.findOne({ where: { id: Number(i.seller_id) } })
            if (!seller) { throw new NotFoundException("seller not found") }
        }

        const client = await this.clientEntity.findOne({ where: { id: Number(client_id) } })
        if (!client) { throw new NotFoundException() }

        if (dto.payment_method === Payment_method.BALANCE) {
            if (Number(client.balance) < Number(total_amount)) {
                throw new BadRequestException('there are not enough funds on the balance')
            }
        }

        const new_order = await this.orderEntity.create({
            client: client,
            delivery_method: dto.delivery_method,
            payment_method: dto.payment_method,
            adress: dto.adress_delivery,
            total_amount: total_amount
        })

        const saved_order = await this.orderEntity.save(new_order)
        const new_orderItem = await this.orderItemService.add(dto, saved_order.id, client_id)



        if (dto.delivery_method === Delivery_method.Delivery) {


            if (dto.payment_method === Payment_method.BANK_CARD) {

                if (dto.payment_client === 'payme') {
                    const url = await this.paymentService.create_url_chack(saved_order.id, saved_order.total_amount)

                    return {
                        url: url,
                        order: saved_order,
                        order_items: new_orderItem.orderItemsArrar,

                    }
                }
                if (dto.payment_client === 'click') {
                    const url = await this.clicService.
                }
            }




            if (dto.payment_method === Payment_method.BALANCE) {

                client.balance -= total_amount
                await this.clientEntity.save(client)
                saved_order.payment_status = STATUS_PAY.PAYED
                await this.orderEntity.save(saved_order)

                const new_delivery: CreateDeliveresDto = {
                    order_id: saved_order.id,
                    delivered_adress: dto.adress_delivery
                }
                const newdelivery = await this.deliveryService.add(new_delivery, saved_order.id)
                saved_order.deliveres = [newdelivery]
                await this.orderEntity.save(saved_order)

                return {
                    order: saved_order,
                    order_items: new_orderItem.orderItemsArrar,

                }
            }
        }

        if (dto.delivery_method === Delivery_method.Pickup) {
            if (dto.payment_method === Payment_method.BALANCE) {
                client.balance -= total_amount
                await this.clientEntity.save(client)
                saved_order.payment_status = STATUS_PAY.PAYED
                await this.orderEntity.save(saved_order)

                const new_pickup: CreateDeliveresDto = {
                    order_id: saved_order.id,
                    delivered_adress: dto.adress_delivery
                }
                const pickup = await this.pickupService.add(new_pickup)
                saved_order.pickup = pickup
                await this.orderEntity.save(saved_order)

                return {
                    order: saved_order,
                    order_items: new_orderItem.orderItemsArrar,
                }

            }

            if (dto.payment_method === Payment_method.BANK_CARD) {
                const url = await this.paymentService.create_url_chack(saved_order.id, total_amount)
                return {
                    url: url,
                    order: saved_order,
                    order_items: new_orderItem.orderItemsArrar,

                }

            }


        }

    }

    async get_all_orders() {
        const orders = await this.orderEntity.find()
        return orders
    }

}















// // }
// }


