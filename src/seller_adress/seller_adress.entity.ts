import { Pickup } from "src/pickup/pickup.entity";
import { Seller } from "src/seller/seller.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('seller_adress')

export class SellerAdress{
    @PrimaryGeneratedColumn()
    id: number

    @ManyToOne(() => Seller, (s) => s.seller_adress)
    @JoinColumn({name: 'seller_id'})
    seller: number

    @Column({type: 'varchar'})
    region: string

    @Column({type: 'varchar'})
    city: string

    @Column({type: 'varchar'})
    home: string

    @OneToMany(() => Pickup, (p) => p.adress)
    pickup_id: Pickup[]


}