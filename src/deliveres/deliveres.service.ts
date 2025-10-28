import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Deliveres } from './deliveres.entity';
import { IsNull, Repository } from 'typeorm';
import { CreateDeliveresDto, FilterDeliveresDto } from './deliveryDTO';
import { Order } from 'src/order/order.entity';
import { NotFoundError } from 'rxjs';
import { Delivery_method, Delivery_status, Payment_method, STATUS_DELIVERY_MAN, platform_incom } from 'src/enums';
import { Delivery_man } from 'src/delivery_man/delivery_man.entity';
import { User } from 'src/user/user.entity';
import { OrderItem } from 'src/order_item/order_item.entity';
import { Client } from 'src/clients/clients.entity';
import { Seller } from 'src/seller/seller.entity';

@Injectable()
export class DeliveresService {

    constructor(
        @InjectRepository(Deliveres)
        private readonly deliveryEntity: Repository<Deliveres>,
        @InjectRepository(Order)
        private readonly orderEntity: Repository<Order>,
        @InjectRepository(Delivery_man)
        private readonly delivery_manEntity: Repository<Delivery_man>,
        @InjectRepository(User)
        private readonly userEntity: Repository<User>,
        @InjectRepository(OrderItem)
        private readonly orderItemEntity: Repository<OrderItem>,
        @InjectRepository(Client)
        private readonly clientEntity: Repository<Client>,
        @InjectRepository(Seller)
        private readonly sellerEntity: Repository<Seller>,
    ) { }

    async add(dto: CreateDeliveresDto, order_id) {
        const order = await this.orderEntity.findOne({ where: { id: order_id } })
        if (!order) { throw new NotFoundException('order not found') }
        const new_delivery = await this.deliveryEntity.create({
            delivery_adress: dto.delivered_adress,
            order: order

        })
        const saved_delivery = await this.deliveryEntity.save(new_delivery)


        return saved_delivery
    }

    async add_delivery_man_to_delivery(delivery_id, delivery_man_id) {
        const delivery = await this.deliveryEntity.findOne({
            where: {
                id: delivery_id,
                delivery_status: Delivery_status.EXPECTAION,
                delivery_man: IsNull()
            }
        })

        if (!delivery) { throw new NotFoundException("delivery not found") }

        const delivery_man = await this.delivery_manEntity.findOne({ where: { id: Number(delivery_man_id) } })
        if (!delivery_man) { throw new NotFoundException() }

        delivery_man.status = STATUS_DELIVERY_MAN.BUSY
        await this.delivery_manEntity.save(delivery_man)

        delivery.delivery_man = delivery_man
        delivery.delivery_status = Delivery_status.DELIVERING

        return await this.deliveryEntity.save(delivery)

    }


    async delivered(delivery_id, delivery_man_id) {

        const courier = await this.delivery_manEntity.findOne({ where: { id: Number(delivery_man_id) } })
        if (!courier) { throw new NotFoundException('courer not found') }

        const delivery = await this.deliveryEntity.findOne({ where: { id: delivery_id, delivery_man: { id: Number(delivery_man_id) } }, relations: ['order'] })
        if (!delivery) { throw new NotFoundException('delivery not found') }

        const order = await this.orderEntity.findOne({ where: { id: delivery.order.id } })
        if (!order) { throw new NotFoundException('order not found') }

        delivery.cloased = new Date()
        delivery.delivery_status = Delivery_status.DELIVERED



        courier.balance = Number(courier.balance) + Number(100)
        courier.status = STATUS_DELIVERY_MAN.FREE
        await this.delivery_manEntity.save(courier)


        order.delivery_status = Delivery_status.DELIVERED

        const orderItems = await this.orderItemEntity.find({ where: { order: { id: order.id } }, relations: ['product', 'product.seller'] })
        
        
        for (let i of orderItems) {
         const seller = await this.sellerEntity.findOne({where:{id: i.product.seller.id}})
         if(!seller) {throw new NotFoundException('seller not found')}

         seller.balance = Number(seller.balance) + Number(i.seller_income)
         await this.sellerEntity.save(seller)
            
            
        }


        await this.orderEntity.save(order)
        return await this.deliveryEntity.save(delivery)


    }

    async cancelled_delivery_by_man(id, man_id) {
        const delivery = await this.deliveryEntity.findOne({ where: { id: Number(id) } })
        if (!delivery) { throw new NotFoundException() }

        const man = await this.delivery_manEntity.findOne({ where: { id: Number(man_id) } })
        if (!man) { throw new NotFoundException() }

        delivery.delivery_status = Delivery_status.EXPECTAION
        delivery.delivery_man = null
        await this.deliveryEntity.save(delivery)

        man.status = STATUS_DELIVERY_MAN.FREE
        man.point = Math.max(0, man.point - 70)

        await this.delivery_manEntity.save(man)
    }

    async canselled_delivery_by_admin(id, user_id) {
        const delivery = await this.deliveryEntity.findOne({ where: { id: Number(id) }, relations: ['order', 'order.client', 'delivery_man'] })
        if (!delivery) { throw new NotFoundException() }

        const user = await this.userEntity.findOne({ where: { id: Number(user_id) } })
        if (!user) { throw new NotFoundException('user not found') }

        delivery.delivery_status = Delivery_status.CANSELLED_BY_USER
        delivery.cloased = new Date()

        await this.deliveryEntity.save(delivery)

        const order = delivery.order

        if (order.payment_method === Payment_method.BANK_CARD) {
            const client = order.client
            client.balance += order.total_amount

            await this.clientEntity.save(client)
        }

        const orderItems = await this.orderItemEntity.find({ where: { order: { id: order.id } } })
        for (let i of orderItems) {
            i.platform_income = 0

        }


        await this.orderItemEntity.save(orderItems)


        return delivery
    }

    async get_all(dto: FilterDeliveresDto) {
        const where: any = {}

        if (dto.delivery_status) {
            where.delivery_status = dto.delivery_status
        }

        const deliveres = await this.deliveryEntity.find({ where })
        return deliveres

    }

    async get_by_id(id) {
        const delivery = await this.deliveryEntity.findOne({ where: { id: Number(id) } })
        return delivery
    }


}
