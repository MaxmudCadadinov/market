import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Permission } from 'src/permissions/permissions.entity'; 
import { SellerProduct } from 'src/seller_products/products.entity';
import { Seller } from 'src/seller/seller.entity';
import { Job } from 'src/job/job.entity';
import { DeletedStatus } from 'src/enums';
import { CategoryProduct } from 'src/category_product/category.entity';
import { Order } from 'src/order/order.entity';
import { Deliveres } from 'src/deliveres/deliveres.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({type: 'varchar'})
  password: string

  @Column({type: 'varchar', default: null})
  refresh_token: string | null

  @Column({ type: 'varchar', length: 255 })
  phone: string;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  create: Date;

  @Column({ type: 'datetime', nullable: true})
  update: Date;

  @Column({type: 'enum', enum: DeletedStatus, default: DeletedStatus.NOT_DELETED})
  deleted_status: DeletedStatus

  @Column({type:'datetime', nullable: true})
  deleted_date: Date

  // Relations
  @ManyToOne(() => Job, (j) => j.user)
  job: Job;

  @ManyToOne(() => Permission, (permission) => permission.users)
  permission: Permission ;

  @OneToMany(() => Seller, (s) => s.updated_user)
  updated_seller_user: Seller[]

  @OneToMany(() => CategoryProduct, (c) => c.created_user)
  created_category: CategoryProduct[]

  @OneToMany(() => CategoryProduct, (c) => c.updated_user)
  updated_category: CategoryProduct[]

  @OneToMany(() => Order, (o) => o.cancelled_user)
  cancelled_user: Order[];


}
