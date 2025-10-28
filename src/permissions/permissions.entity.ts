import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { User } from 'src/user/user.entity';
import { Seller } from 'src/seller/seller.entity';
import { Client } from 'src/clients/clients.entity';
import { Delivery_man } from 'src/delivery_man/delivery_man.entity';

@Entity('permissions')
export class Permission {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  // Relations
  @OneToMany(() => User, (user) => user.permission)
  users: User[];

  @OneToMany(() => Seller, (s) => s.permission)
  seller: User[];

  @OneToMany(() => Client, (c) => c.permission)
  clients: Client[];

  @OneToMany(() => Delivery_man, (u) => u.permission)
  delivery_mans: User[];
}
