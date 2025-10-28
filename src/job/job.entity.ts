import { User } from "src/user/user.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('job')
export class Job{
    @PrimaryGeneratedColumn()
    id: number

    @Column({type: 'varchar'})
    name: string

    @OneToMany(() => User, (u) => u.job)
    user: User[]
}