import {Entity,PrimaryGeneratedColumn,Column,ManyToOne,JoinColumn,} from 'typeorm';
import { SellerProduct } from 'src/seller_products/products.entity'; 
import { Client } from 'src/clients/clients.entity';

@Entity('reviews')
export class Review {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  text: string;

  @Column({ type: 'int', nullable: true })
  rating: number;

  @Column({ type: 'datetime', nullable: true })
  created: Date;

  @Column({ type: 'int', nullable: true })
  product_id: number;

  @Column({ type: 'int', nullable: true })
  client_id: number;

  // Relations
  @ManyToOne(() => SellerProduct, (product) => product.reviews)
  @JoinColumn({ name: 'product_id' })
  product: SellerProduct;

  @ManyToOne(() => Client, (client) => client.reviews)
  @JoinColumn({ name: 'client_id' })
  client: Client;
}
