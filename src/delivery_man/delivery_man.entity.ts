import { Deliveres } from "src/deliveres/deliveres.entity";
import { DeletedStatus, STATUS_DELIVERY_MAN } from "src/enums";
import { Order } from "src/order/order.entity";
import { Permission } from "src/permissions/permissions.entity";
import { User } from "src/user/user.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('delivery_man')
export class Delivery_man{
    @PrimaryGeneratedColumn()
    id: number

    @Column({type:'varchar'})
    name: string

    @Column({type: 'varchar'})
    password: string

    @Column({type: 'varchar', nullable: true})
    refresh_token: string | null

    @Column({type: 'enum', enum: STATUS_DELIVERY_MAN, default: STATUS_DELIVERY_MAN.FREE})
    status: STATUS_DELIVERY_MAN

    @OneToMany(() => Deliveres, (o) => o.delivery_man)
    delivered_man: Deliveres[]

    @Column({type: 'decimal', default: 0})
    balance: number

    @Column({type: 'varchar', unique: true,})
    phone: string

    @Column({type: 'int', default: 100})
    point: number

    @Column({type: 'datetime', default: () => 'CURRENT_TIMESTAMP'})
    created_date: Date

    @Column({type: 'datetime', default: null})
    deleted_date: Date
    
    @Column({type: 'enum', enum: DeletedStatus, default: DeletedStatus.NOT_DELETED})
    Deleted_status: DeletedStatus

    @ManyToOne(() => Permission, (u) => u.delivery_mans)
    @JoinColumn({name: 'permission_id'})
    permission: Permission

}
