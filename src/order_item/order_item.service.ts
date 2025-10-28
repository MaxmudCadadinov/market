import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { OrderItem } from './order_item.entity';
import { Repository } from 'typeorm';
import { CreateOrderItemDto, UpdateOrderItemsDto } from './order_itemsDTO';
import { Order } from 'src/order/order.entity';
import { CreateOrderDto } from 'src/order/orderDTO';
import { Seller } from 'src/seller/seller.entity';
import { SellerProduct } from 'src/seller_products/products.entity';

@Injectable()
export class OrderItemService {
    constructor(
        @InjectRepository(OrderItem)
        private readonly orderItemEntity: Repository<OrderItem>,
        @InjectRepository(Order)
        private readonly orderEntity: Repository<Order>,
        @InjectRepository(Seller)
        private readonly sellerEntity: Repository<Seller>,
        @InjectRepository(SellerProduct)
        private readonly productEntity: Repository<SellerProduct>,
    ) { }

    async add(dto: CreateOrderDto, order_id, client_id) {
        const order = await this.orderEntity.findOne({ where: { id: Number(order_id) } })
        if (!order) { throw new NotFoundException() }

        const items = dto.order_items

        let orderItemsArrar: OrderItem[] = []
        for (let i of items) {
            const product = await this.productEntity.findOne({ where: { id: Number(i.product_id) } })
            const seller = await this.sellerEntity.findOne({ where: { id: Number(i.seller_id) } })
            if(!seller){ throw new NotFoundException("seller not found") }
            const total_amount = product!.product_price * i.quantity
            const seller_income = total_amount * (seller.seller_comission / 100)
            const platform_income = (total_amount - seller_income)

            const new_order_item = await this.orderItemEntity.create({
                order_id: order.id,
                product_id: i.product_id,
                quantity: i.quantity,
                total_amount: total_amount,
                product_name: product!.product_name,
                seller_income: seller_income,
                platform_income: platform_income,
                order: order,
                product: product!
            })
            const saved_order_item = await this.orderItemEntity.save(new_order_item)
            orderItemsArrar.push(saved_order_item)
        }
        return { orderItemsArrar }




    }

}
