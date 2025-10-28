import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class LoginDTO{
    @ApiPropertyOptional()
    @IsString()
    phone: string

    @ApiPropertyOptional()
    @IsString()
    password: string
}