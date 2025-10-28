import { Type } from "class-transformer";
import { IsInt } from "class-validator";

export class AddPickupDTO {
    @IsInt()
    @Type(() => Number)
    adress_id: number;
    
    @IsInt()
    @Type(() => Number)
    order_id: number
}