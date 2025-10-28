import { STATUS_PAY } from 'src/enums';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';


@Entity('transactions')
export class Transaction {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  transaction_id: string;

  @Column('float')
  amount: number;

  @Column({ type: 'datetime' })
  time: Date;

  @Column({ type: 'datetime', nullable: true })
  perform_time: Date | null;

  @Column({ type: 'datetime', nullable: true })
  cancel_time: Date | null;

  @Column({ nullable: true })
  reason: number;

  @Column({ type: 'enum', enum: STATUS_PAY })
  status_pay: number; // 1 - создан, 2 - оплачен, -1 - отменён

  @Column({type: 'int'})
  user: number;

  @Column({type: 'int'})
  order: number;

}
