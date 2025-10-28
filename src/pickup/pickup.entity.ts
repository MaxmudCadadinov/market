import { Client } from "src/clients/clients.entity";
import { PickupSTATUS } from "src/enums";
import { Order } from "src/order/order.entity";
import { SellerAdress } from "src/seller_adress/seller_adress.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('pickup')

export class Pickup {

    @PrimaryGeneratedColumn()
    id: number

    @ManyToOne(() => Order, (o) => o.pickup)
    @JoinColumn({ name: 'order_id' })
    order: Order

    @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
    created_date: Date

    @Column({ type: 'datetime', nullable: true })
    taked_date: Date

    @Column({ type: 'varchar', length: 255 })
    adress: string

    @Column({ type: 'enum', enum: PickupSTATUS, default: PickupSTATUS.NOT_TAKED })
    pickup_status: PickupSTATUS

    @ManyToOne(() => Client, (c) => c.pickuped_client)
    @JoinColumn({ name: 'client_id' })
    client: Client

    @OneToMany(() => Order, (order) => order.pickup, { cascade: true })
    orders: Order[];



}