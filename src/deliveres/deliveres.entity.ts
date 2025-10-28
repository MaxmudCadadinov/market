import { Delivery_man } from "src/delivery_man/delivery_man.entity";
import { Delivery_method, Delivery_status } from "src/enums";
import { Order } from "src/order/order.entity";
import { User } from "src/user/user.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('deliveres')
export class Deliveres{
    @PrimaryGeneratedColumn()
    id: number

    @ManyToOne(() => Delivery_man, (m) => m.delivered_man, {nullable: true})
    @JoinColumn({name: 'delivered_man_id'})
    delivery_man: Delivery_man | null

    @Column({type: 'enum', enum: Delivery_status, default: Delivery_status.EXPECTAION})
    delivery_status: Delivery_status

    @Column({type: 'varchar'})
    delivery_adress: string

    @ManyToOne(() => Order, (o) => o.deliveres)
    @JoinColumn({name: 'order_id'})
    order: Order

    @Column({type: 'datetime', nullable: true})
    cloased: Date


    


}