import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne } from 'typeorm';
import { SellerProduct } from 'src/seller_products/products.entity';
import { DeletedStatus } from 'src/enums';
import { User } from 'src/user/user.entity';
import { Order } from 'src/order/order.entity';
import { SellerAdress } from 'src/seller_adress/seller_adress.entity';
import { Permission } from 'src/permissions/permissions.entity';


@Entity('sellers')
export class Seller {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 255 })
  phone: string;

  @Column({type: 'varchar'})
  password: string

  @Column({type: 'varchar', default: null})
  refresh_token: string | null

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  create: Date;

  @Column({ type: 'datetime', nullable: true })
  update: Date;

  @ManyToOne(() => User, (u) => u.updated_seller_user, { nullable: true })
  updated_user: User

  @Column({ type: 'enum', enum: DeletedStatus, default: DeletedStatus.NOT_DELETED })
  deleted_status: DeletedStatus;

  @Column({ type: 'datetime', nullable: true })
  deleted_date: Date;

  @Column({ type: 'int', default: 100 })
  reting: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  seller_comission: number;

  @Column({type: 'decimal', precision: 15, scale: 2, default: 0})
  balance: number;

  // Relations
  @OneToMany(() => SellerProduct, (product) => product.seller)
  products: SellerProduct[];

  @OneToMany(() => Order, (order) => order.cancelled_seller)
  cancelled_seller: Order[];

  @OneToMany(() => SellerAdress, (s) => s.seller)
  seller_adress: SellerAdress[];

  @ManyToOne(() => Permission, (permission) => permission.seller)
  permission: Permission;
}
