import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany, } from 'typeorm';
import { Seller } from 'src/seller/seller.entity';
import { CategoryProduct } from 'src/category_product/category.entity';

import { Cart } from 'src/cart/cart.entity';
import { Review } from 'src/rewiews/rewiews.entity';
import { OrderItem } from 'src/order_item/order_item.entity';
import { DeletedStatus } from 'src/enums';

@Entity('seller_products')
export class SellerProduct {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  product_name: string;

  @Column({ type: 'int', nullable: true })
  remainder: number;

  @Column({ type: 'varchar', length: 50, unique: true, nullable: false})
  article: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  product_price: number;

  @Column({ type: 'decimal', default: 5 })
  product_reviews: number

  // Relations
  @ManyToOne(() => Seller, (seller) => seller.products)
  @JoinColumn({ name: 'seller_id' })
  seller: Seller;

  @ManyToOne(() => CategoryProduct, (category) => category.products)
  @JoinColumn({ name: 'category_id' })
  category: CategoryProduct;

  @OneToMany(() => Cart, (cart) => cart.product)
  carts: Cart[];

  @OneToMany(() => Review, (review) => review.product, {nullable: true})
  reviews: Review[];

  @OneToMany(() => OrderItem, (orderItem) => orderItem.product)
  order_items: OrderItem[];

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  created: Date;

  @Column({ type: 'datetime', nullable: true })
  updated: Date;

  @Column({type: 'enum', enum: DeletedStatus, default: DeletedStatus.NOT_DELETED})
  deletedStatus: DeletedStatus

  @Column({ type: 'datetime', nullable: true })
  deleted_date: Date;

 

}
