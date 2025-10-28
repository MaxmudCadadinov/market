import {Entity,PrimaryGeneratedColumn,Column,ManyToOne,JoinColumn,} from 'typeorm';
import { Order } from 'src/order/order.entity'; 
import { SellerProduct } from 'src/seller_products/products.entity'; 

@Entity('order_items')
export class OrderItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', nullable: true })
  order_id: number;

  @Column({ type: 'int', nullable: true })
  product_id: number;

  @Column({ type: 'int', default: 1 })
  quantity: number;

  @Column({type:'decimal'})
  total_amount: number

  @Column({ type: 'varchar', length: 255 })
  product_name: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  seller_income: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  platform_income: number;

  // 🔗 Relations
  @ManyToOne(() => Order, (order) => order.order_items, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @ManyToOne(() => SellerProduct, (product) => product.order_items, {onDelete: 'CASCADE',})
  @JoinColumn({ name: 'product_id' })
  product: SellerProduct;
}
