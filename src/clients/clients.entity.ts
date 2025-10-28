import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne, JoinColumn } from 'typeorm';
import { Order } from 'src/order/order.entity'; 
import { Cart } from 'src/cart/cart.entity'; 
import { Review } from 'src/rewiews/rewiews.entity'; 
import { DeletedStatus } from 'src/enums';
import { Pickup } from 'src/pickup/pickup.entity';
import { Permission } from 'src/permissions/permissions.entity';

@Entity('clients')
export class Client {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 255 })
  phone: string;

  @Column({type: 'varchar'})
  password: string

  @Column({ type: 'varchar', nullable: true})
  refresh_token: string | null;

  @Column({type: 'decimal', default: 0})
  balance: number

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  created: Date;

  @Column({ type: 'datetime', nullable: true })
  updated: Date;

  @Column({type: 'enum', enum: DeletedStatus,default: DeletedStatus.NOT_DELETED})
  deleted_status: DeletedStatus;

  @Column({ type: 'datetime', nullable: true })
  deleted_date: Date;

  // Relations
  @OneToMany(() => Order, (order) => order.client)
  orders: Order[];

  @OneToMany(() => Cart, (cart) => cart.client)
  carts: Cart[];

  @OneToMany(() => Review, (review) => review.client)
  reviews: Review[];

  @OneToMany(() => Order, (order) => order.cancelled_client)
  cancelled_client: Order[];

  @OneToMany(() => Pickup, (p) => p.client)
  pickuped_client: Pickup[]

  @ManyToOne(() => Permission, (p) => p.clients)
  @JoinColumn({name: 'permission_id'})
  permission: Permission;
}
