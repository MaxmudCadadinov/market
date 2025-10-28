export enum DeletedStatus {
  DELETED = 'deleted',
  NOT_DELETED = 'not_deleted',
}

export enum Payment_method {
  BANK_CARD = 'bank_card',
  BALANCE = 'balance'
}

export enum PaymentClient{
  PAYME = 'payme',
  CLICK = 'click'
}

export enum Delivery_method{
  Delivery = 'delivery',
  Pickup = 'pickup'
}

export enum Delivery_status{
  EXPECTAION = 'expectation',
  DELIVERING = 'delivering',
  DELIVERED = 'delivered',
  CANCELLED_BY_CLIENT = 'canseled by client',
  CANSELLED_BY_USER = 'canselled by user'
  

}

export enum STATUS_PAY{
    PAYED = 2,
    NOT_PAYED = 1,
    CANCELED=-1,
    
}

export enum STATUS_DELIVERY_MAN{
  FREE = 'free',
  BUSY = 'busy'
}

export enum PickupSTATUS{
  TAKED = 'taked',
  NOT_TAKED = 'not_taked'
}

export const platform_incom = {
  income: 0
}