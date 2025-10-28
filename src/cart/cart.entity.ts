import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { SellerProduct } from 'src/seller_products/products.entity'; 
import { Client } from 'src/clients/clients.entity'; 

@Entity('cart')
export class Cart {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', nullable: true })
  quantity: number;

  @Column({type: 'datetime', default: () => 'CURRENT_TIMESTAMP'})
  created_date: Date

  // Relations
  @ManyToOne(() => SellerProduct, (product) => product.carts)
  @JoinColumn({ name: 'product_id' })
  product: SellerProduct;

  @ManyToOne(() => Client, (client) => client.carts)
  @JoinColumn({ name: 'client_id' })
  client: Client;
}
