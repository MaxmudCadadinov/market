import { Injectable } from '@nestjs/common';
import { CancelTransaction, CheckPerformTransaction, CheckTransaction, CreateTransaction, GetStatement, PAYMEDTO, PerformTransaction } from './paymeDTO'
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user/user.entity';
import { Between, Repository } from 'typeorm';
import { Order } from 'src/order/order.entity';
import { Delivery_method, STATUS_PAY } from 'src/enums';
import { PaymeErrorData, TransactionError } from './objects/PaymeErrorData';
import { Transaction } from './trunsaction.entity';
import { DateTime } from 'luxon';
import { ErrorStatusCodes } from './objects/error_status_codes';
import { TransactionMethods } from './objects/transaction_methods';
import { ConfigService } from '@nestjs/config';
import { Deliveres } from 'src/deliveres/deliveres.entity';
import { DeliveresService } from 'src/deliveres/deliveres.service';
import { CreateDeliveresDto } from 'src/deliveres/deliveryDTO';
import { PickupService } from 'src/pickup/pickup.service';
import { Client } from 'src/clients/clients.entity';





@Injectable()
export class PaymentService {
    constructor(
        private configService: ConfigService,
        private deliveryService: DeliveresService,
        private pickupService: PickupService
    ) { }
    private merchantId = process.env.PAYME_MERCHANT_ID
    @InjectRepository(Client)
    private userEntity: Repository<Client>
    @InjectRepository(Order)
    private orderEntity: Repository<Order>
    @InjectRepository(Transaction)
    private transactionEntity: Repository<Transaction>




    async create_url_chack(order_id: number, amount: number) {

        const merchant_id = this.configService.get<string>('MERCHANT_ID')
        const param = `m=${merchant_id};ac.order_id=${order_id};a=${amount}`
        const base64 = Buffer.from(param).toString('base64');
        const url = `https://checkout.paycom.uz/${base64}`
        return url
    }

    async payme(dto: PAYMEDTO) {
        const { method, id: requestID } = dto
        console.log(method)
        try {
            if (method === TransactionMethods.CheckPerformTransaction) {
                return await this.checkPerformTransaction(dto as CheckPerformTransaction)

            } else if (method === TransactionMethods.CreateTransaction) {
                return await this.createTransaction(dto as CreateTransaction)

            } else if (method === TransactionMethods.PerformTransaction) {
                return await this.performTransaction((dto as PerformTransaction), requestID)

            } else if (method === TransactionMethods.CancelTransaction) {
                return await this.CancelTransaction((dto as CancelTransaction), requestID)

            } else if (method === TransactionMethods.CheckTransaction) {
                return await this.CheckTransaction((dto as CheckTransaction), requestID)

            } else if (method === TransactionMethods.GetStatement) {
                return await this.GetStatement((dto as GetStatement))
            }

        } catch (error: any) {
            if (error instanceof TransactionError) {
                return { error: error.transactionError, id: requestID }
            }
            console.log(error)

        }



    }

    async checkPerformTransaction(dto: CheckPerformTransaction) {
        const requestID = dto.id
        const orderID = Number(dto.params?.account?.order_id)
        console.log('Order ID:', orderID);
        const order = await this.orderEntity.findOne({ where: { id: orderID } });
        if (!order) { throw new TransactionError(PaymeErrorData.Pending, requestID) }

        if (!dto.params.amount || dto.params.amount <= 0) {
            return { error: PaymeErrorData.InvalidAmount };
        }

        return { result: { allow: true } };
    }




    async createTransaction(dto: CreateTransaction) {
        // console.log('109')
        const requestID = dto.id

        const transId = dto.params?.id;
        const amount = dto.params?.amount;
        const time = dto.params.time
        // Проверяем, есть ли уже транзакция с таким ID
        const existing = await this.transactionEntity.findOne({ where: { transaction_id: transId }, });


        const order = await this.orderEntity.findOne({ where: { id: existing?.order } });
        if (!order) { return { error: PaymeErrorData.OrderNotFound, id: transId }; }
        const orderID = order.id
        if (existing) {
            console.log('132', existing)
            if (existing.status_pay !== 1) { return { error: PaymeErrorData.CantDoOperation, transId } }
            if (existing?.status_pay === 1) {
                const t = this.isExpired(existing.time)
                if (!t) {
                    console.log('137')
                    return {
                        "result": {
                            "create_time": time,
                            "transaction": existing.id.toString(),
                            "state": existing.status_pay
                        }
                    }
                }
                if (t) {
                    console.log('147')
                    existing.status_pay = -1
                    existing.reason = 4
                    existing.cancel_time = new Date()
                    await this.transactionEntity.save(existing)
                    return { error: PaymeErrorData.CantDoOperation, transId }
                }
            }
        }
        if (!existing) {
            console.log('no exist t4');
            const obj: CheckPerformTransaction = {
                "method": TransactionMethods.CheckPerformTransaction,
                "params": {
                    "amount": amount,
                    "account": {
                        "order_id": orderID.toString()
                    }
                },
                id: transId
            }
            const performtrans = await this.checkPerformTransaction(obj)
            if (performtrans.error) { return performtrans.error }

            if (performtrans.result?.allow) {
                console.log('11111')
                const order = await this.orderEntity.findOne({ where: { id: orderID }, relations: ['client'] });
                if (!order) return { error: PaymeErrorData.OrderNotFound, id: transId };

                const user = await this.userEntity.findOne({ where: { id: order.client.id } });
                if (!user) { return { error: PaymeErrorData.UserNotFound, id: transId } };

                const new_truns = await this.transactionEntity.create({
                    transaction_id: transId,
                    amount: amount,
                    time: new Date(time * 1000),
                    status_pay: 1,
                    user: user.id,
                    order: order.id
                })
                console.log('2222')
                await this.transactionEntity.save(new_truns)

                order.payment_status = 1
                await this.orderEntity.save(order)
                return {
                    "result": {
                        "create_time": time,
                        "transaction": new_truns.id.toString(),
                        "state": new_truns.status_pay
                    }
                }
            }
        }

    }

    async performTransaction(dto, requestID) {
        const perform_time = Date.now()
        const { id } = (dto as CreateTransaction).params
        const truns = await this.transactionEntity.findOne({ where: { transaction_id: id } })

        if (!truns) { throw new TransactionError(PaymeErrorData.TransactionNotFound, requestID) }
        if (truns) {
            //console.log('205', truns)
            if (truns.status_pay !== 1) {
                if (truns.status_pay === 2) {
                    return {
                        "result": {
                            "transaction": "5123",
                            "perform_time": truns.perform_time?.getTime(),
                            "state": 2
                        }


                    }
                }
                if (truns.status_pay === 2) { throw new TransactionError(PaymeErrorData.CantDoOperation, requestID) }
            }
            if (truns.status_pay === 1) {
                console.log('222')
                console.log('truns.time', truns.time)
                const t = await this.isExpired(truns.time)
                if (t) {
                    console.log('224')
                    truns.status_pay = -1
                    truns.reason = 4
                    truns.cancel_time = new Date()
                    await this.transactionEntity.save(truns)
                    throw new TransactionError(PaymeErrorData.CantDoOperation, requestID)
                }
                if (!t) {
                    console.log('232')
                    truns.status_pay = 2
                    truns.perform_time = new Date(perform_time)
                    const order_id = truns.order
                    await this.transactionEntity.save(truns)
                    const order = await this.orderEntity.findOne({ where: { id: order_id } })
                    if (order) {
                        order.payment_status = STATUS_PAY.PAYED
                        await this.orderEntity.save(order)
                        if (order.delivery_method === Delivery_method.Delivery) {

                            const obj: CreateDeliveresDto = {
                                "delivered_adress": order.adress,
                                "order_id": order.id
                            }
                            await this.deliveryService.add(obj, order.id)
                        }
                        if (order.delivery_method === Delivery_method.Pickup) {
                            const obj: CreateDeliveresDto = {
                                "delivered_adress": order.adress,
                                "order_id": order.id
                            }
                            await this.pickupService.add(obj)
                        }


                    }
                }
                return {
                    "result": {
                        "transaction": truns.id.toString(),
                        "perform_time": truns.perform_time?.getTime(),
                        "state": 2
                    }
                }
            }
            if (this.isExpired(truns.time)) {
                truns.status_pay = -1,
                    truns.reason = 4
                await this.transactionEntity.save(truns)
                throw new TransactionError(PaymeErrorData.CantDoOperation, requestID)
            }
            await this.orderEntity.update({ id: truns.order }, { payment_status: STATUS_PAY.PAYED })
            truns.status_pay = 2
            truns.perform_time = new Date()
            await this.transactionEntity.save(truns)
            return {
                "jsonrpc": "2.0",
                "id": requestID,
                "result": {
                    "transaction": truns.transaction_id,
                    "perform_time": truns.perform_time.getTime() / 1000,
                    "state": truns.status_pay
                }
            }
        }
    }

    async CancelTransaction(dto: CancelTransaction, requestID) {

        const requestId = dto.id

        const { id, reason } = (dto as CancelTransaction).params
        const truns = await this.transactionEntity.findOne({ where: { transaction_id: id } })
        if (!truns) throw new TransactionError(PaymeErrorData.TransactionNotFound, requestId)


        if (truns.status_pay === 1) {

            truns.status_pay = -1
            truns.reason = reason
            truns.cancel_time = new Date()
            await this.transactionEntity.save(truns)
            return {
                "result": {
                    "transaction": truns.id.toString(),
                    "cancel_time": truns.cancel_time.getTime(),
                    "state": truns.status_pay
                }
            }
        }
        if (truns.status_pay !== 2) {
            return {
                "result": {
                    "transaction": truns.id.toString(),
                    "cancel_time": truns.cancel_time!.getTime() / 1000,
                    "state": truns.status_pay
                }
            }
        }
        if (truns.status_pay === 2) {
            return { error: PaymeErrorData.CantDoOperation }
        }








    }

    async CheckTransaction(dto, requestID) {
        const { id } = (dto as CheckTransaction).params
        const trans = await this.transactionEntity.findOne({ where: { transaction_id: id } })
        if (!trans) {
            throw new TransactionError(PaymeErrorData.TransactionNotFound, requestID)
        }
        return {
            "result": {
                "create_time": new Date(trans!.time).getTime(),
                "perform_time": (trans!.perform_time?.getTime() || 0),
                "cancel_time": (trans!.cancel_time?.getTime() || 0),
                "transaction": trans?.id.toString(),
                "state": trans!.status_pay,
                "reason": trans!.reason || null
            }

        }


    }

    async GetStatement(dto) {
        const { from, to } = (dto as GetStatement).params
        //console.log(from, to)
        const time_from = new Date(Number(from))
        const time_to = new Date(Number(to))
        //console.log(time_from, time_to)
        const from_to = await this.transactionEntity.find({ where: { time: Between(time_from, time_to) } })
        //console.log(from_to)
        if (from_to.length === 0) {
            return {
                "result": {
                    "transactions": []
                }
            }
        }
        if (from_to.length > 0) {
            for(let i of from_to){
                console.log('i time', i.time, 'timestamp',i.time.getTime())
            }
            //console.log('from to', from_to)
            const obj = from_to.map(truns => ({
                id: truns.transaction_id,
                time: truns.time.getTime(),
                amount: truns.amount,
                account: { order_id: truns.order.toString() },
                create_time: truns.time.getTime(),
                perform_time: truns.perform_time ? truns.perform_time.getTime() : 0,
                cancel_time: truns.cancel_time ? truns.cancel_time.getTime() : 0,
                transaction: truns.id.toString(),
                state: truns.status_pay,
                reason: truns.reason ?? 0,

            }))
            
            return {result: { transactions: obj }}
        }


    }

    private isExpired(createdAt: Date) {
        const threshold = DateTime.now().minus({ minutes: 720 }).toJSDate();
        console.log(threshold, createdAt)
        return createdAt < threshold;
    }
}
