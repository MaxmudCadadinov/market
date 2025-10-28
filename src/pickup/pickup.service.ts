import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateDeliveresDto } from 'src/deliveres/deliveryDTO';
import { Order } from 'src/order/order.entity';
import { Repository } from 'typeorm';
import { Pickup } from './pickup.entity';
import { Seller } from 'src/seller/seller.entity';
import { Delivery_status, PickupSTATUS } from 'src/enums';
import { Client } from 'src/clients/clients.entity';
import { OrderItem } from 'src/order_item/order_item.entity';

@Injectable()
export class PickupService {

    constructor(
        @InjectRepository(Order)
        private readonly orderEntity: Repository<Order>,
        @InjectRepository(Pickup)
        private readonly pickupEntity: Repository<Pickup>,
        @InjectRepository(Client)
        private readonly clientEntity: Repository<Client>,
        @InjectRepository(OrderItem)
        private readonly orderItemEntity: Repository<OrderItem>,
        @InjectRepository(Seller)
        private readonly sellerEntity: Repository<Seller>

    ) { }


    async add(dto: CreateDeliveresDto) {
        const order = await this.orderEntity.findOne({ where: { id: dto.order_id }, relations: ['client'] })
        if (!order) { throw new NotFoundException('order not found') }


        const new_pickup = await this.pickupEntity.create({
            adress: dto.delivered_adress,
            order: order,
            client: order.client

        })
        const saved_pickup = await this.pickupEntity.save(new_pickup)

        return saved_pickup
    }

    async take_pickup(client_id, pickup_id) {
        const seller = await this.clientEntity.findOne({ where: { id: client_id } })
        if (!seller) { throw new NotFoundException() }
        
        const pickup = await this.pickupEntity.findOne({ where: { id: Number(pickup_id) } ,relations:['order']})
        if (!pickup) { throw new NotFoundException('pickup not found') }

        const order = await this.orderEntity.findOne({ where: { id: pickup.order.id } })
        if (!order) { throw new NotFoundException('order not found') }

        order.delivery_status = Delivery_status.DELIVERED
        await this.orderEntity.save(order)

        pickup.taked_date = new Date()
        pickup.pickup_status = PickupSTATUS.TAKED


        const order_items = await this.orderItemEntity.find({ where: { order: { id: order.id } }, relations:['product', 'product.seller'] })
        for (let i of order_items) {
            const seller = await this.sellerEntity.findOne({ where: { id: i.product.seller.id } })
            if (!seller) { throw new NotFoundException('seller not found') }

            seller.balance = Number(seller.balance) + Number(i.seller_income)
            await this.sellerEntity.save(seller)
        }

        return await this.pickupEntity.save(pickup)
    }
}
