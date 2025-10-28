import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne } from 'typeorm';
import { SellerProduct } from 'src/seller_products/products.entity'; 
import { User } from 'src/user/user.entity';
import { DeletedStatus } from 'src/enums';

@Entity('category_product')
export class CategoryProduct {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;
//////
  @Column({type:'datetime', default: () => 'CURRENT_TIMESTAMP'})
  create_date: Date

  @ManyToOne(() => User, (u) => u.created_category)
  created_user: User
/////
  @Column({type:'datetime', nullable:true})
  updated_date: Date

  @ManyToOne(() => User, (u) => u.updated_category)
  updated_user: User
////

  @Column({type: 'enum', enum: DeletedStatus, default: DeletedStatus.NOT_DELETED})
  deleted_status: DeletedStatus

  @Column({type:'datetime', nullable:true})
  deleted_date: Date

  @OneToMany(() => SellerProduct, (product) => product.category)
  products: SellerProduct[];
}