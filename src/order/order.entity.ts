import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany, } from 'typeorm';
import { Client } from 'src/clients/clients.entity';

import { OrderItem } from 'src/order_item/order_item.entity';
import { Delivery_method, Delivery_status, Payment_method, STATUS_PAY } from 'src/enums';
import { User } from 'src/user/user.entity';
import { Delivery_man } from 'src/delivery_man/delivery_man.entity';
import { Deliveres } from 'src/deliveres/deliveres.entity';
import { Seller } from 'src/seller/seller.entity';
import { Pickup } from 'src/pickup/pickup.entity';




@Entity('order')
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Client, (client) => client.orders)
  @JoinColumn({ name: 'client_id' })
  client: Client;

  @Column({ type: 'enum', enum: Payment_method })
  payment_method: Payment_method

  @Column({ type: 'enum', enum: Delivery_method })
  delivery_method: Delivery_method

  @Column({ type: 'enum', enum: Delivery_status, default: Delivery_status.EXPECTAION })
  delivery_status: Delivery_status

  @Column({ type: 'enum', enum: STATUS_PAY, default: STATUS_PAY.NOT_PAYED, })
  payment_status: STATUS_PAY;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  total_amount: number;

  @OneToMany(() => Deliveres, (d) => d.order)
  deliveres: Deliveres[]

  @Column({ type: 'varchar' })
  adress: string

  @OneToMany(() => OrderItem, (item) => item.order)
  order_items: OrderItem[];

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  created: Date;

  @Column({ type: 'datetime', nullable: true })
  cancelled_date: Date

  @ManyToOne(() => Client, (c) => c.cancelled_client, { nullable: true })
  @JoinColumn({ name: 'cancelled_client_id' })
  cancelled_client: Client

  @ManyToOne(() => Seller, (s) => s.cancelled_seller, { nullable: true })
  @JoinColumn({ name: 'cancelled_seller_id' })
  cancelled_seller: Client

  @ManyToOne(() => User, (u) => u.cancelled_user, { nullable: true })
  @JoinColumn({ name: 'cancelled_user_id' })
  cancelled_user: User

  @ManyToOne(() => Pickup, (pickup) => pickup.orders, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'pickup_id' })
  pickup: Pickup;


}
