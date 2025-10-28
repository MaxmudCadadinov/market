import { IsEnum, IsObject, IsString } from "class-validator";
import { TransactionMethods } from "./objects/transaction_methods"; 





interface Account {
    order_id: string,

}

export class PAYMEDTO {

    @IsString()
    id: string

    @IsEnum({ enum: TransactionMethods })
    method: TransactionMethods
}


export class CheckPerformTransaction extends PAYMEDTO {
    @IsObject()
    params: { amount: number, account: Account }
}

export class CreateTransaction extends PAYMEDTO {
    @IsObject()
    params: { amount: number, account: Account, id: string, time: number }

}

export class PerformTransaction extends PAYMEDTO {
    @IsObject()
    params: { id: string }

}

export class CancelTransaction extends PAYMEDTO {
    @IsObject()
    params: { id: string, reason: number }

}

export class CheckTransaction extends PAYMEDTO {
    @IsObject()
    params: { id: string, reason: string }

}

export class GetStatement extends PAYMEDTO {
    @IsObject()
    params: { from: number, to: number }

}