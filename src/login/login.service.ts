import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Delivery_man } from 'src/delivery_man/delivery_man.entity';
import { Seller } from 'src/seller/seller.entity';
import { User } from 'src/user/user.entity';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { access } from 'fs';
import { LoginDTO } from './loginDTO';
import { Client } from 'src/clients/clients.entity';



@Injectable()
export class LoginService {
    constructor(
        private readonly jwtservice: JwtService,
        @InjectRepository(Seller)
        private readonly sellerEntity: Repository<Seller>,
        @InjectRepository(User)
        private readonly userEntity: Repository<User>,
        @InjectRepository(Delivery_man)
        private readonly manEntity: Repository<Delivery_man>,
        @InjectRepository(Client)
        private readonly clientEntity: Repository<Client>,
    ) { }

    async login_seller(dto: LoginDTO) {
        const seller = await this.sellerEntity.findOne({ where: { phone: dto.phone, password: dto.password }, relations: ['permission'] })
        if (!seller) { throw new NotFoundException('seller not found') }
        const access_token = this.jwtservice.sign({ user_id: seller.id, role: seller.permission.name }, { secret: process.env.ACCESS_TOKEN_SECRET, expiresIn: '3h' })
        const refresh_token = this.jwtservice.sign({ user_id: seller.id, role: seller.permission.name }, { secret: process.env.REFRESH_TOKEN_SECRET, expiresIn: '7d' })

        seller.refresh_token = refresh_token
        await this.sellerEntity.save(seller)

        return { access_token: access_token, refresh_token: refresh_token }
    }

    async login_user(dto: LoginDTO) {


        const user = await this.userEntity.findOne({ where: { phone: dto.phone, password: dto.password }, relations: ['permission'] })
        if (!user) { throw new NotFoundException('user not found') }
        const access_token = this.jwtservice.sign({ user_id: user.id, role: user.permission?.name }, { secret: process.env.ACCESS_TOKEN_SECRET, expiresIn: '3h' })
        const refresh_token = this.jwtservice.sign({ user_id: user.id, role: user.permission?.name }, { secret: process.env.REFRESH_TOKEN_SECRET, expiresIn: '7d' })

        user.refresh_token = refresh_token
        await this.userEntity.save(user)
        
        return { access_token: access_token, refresh_token: refresh_token }
    }

    async login_deliveryMan(dto: LoginDTO) {
        const man = await this.manEntity.findOne({ where: { password: dto.password, phone: dto.phone }, relations: ['permission'] })
        if (!man) { throw new NotFoundException('seller not found') }
        const access_token = this.jwtservice.sign({ user_id: man.id, role: 'delivery_man' }, { secret: process.env.ACCESS_TOKEN_SECRET, expiresIn: '3h' })
        const refresh_token = this.jwtservice.sign({ user_id: man.id, role: 'delivery_man' }, { secret: process.env.REFRESH_TOKEN_SECRET, expiresIn: '7d' })

         await this.manEntity.update({id: man.id}, { refresh_token: refresh_token });
        

        return { access_token: access_token, refresh_token: refresh_token }
    }

    async login_client(dto: LoginDTO) {
        const client = await this.clientEntity.findOne({ where: {  phone: dto.phone, password: dto.password } })

        if (!client) { throw new NotFoundException('client not found') }
        const access_token = this.jwtservice.sign({ user_id: client.id, role: 'client' }, { secret: process.env.ACCESS_TOKEN_SECRET, expiresIn: '3h' })
        const refresh_token = this.jwtservice.sign({ user_id: client.id, role: 'client' }, { secret: process.env.REFRESH_TOKEN_SECRET, expiresIn: '7d' })
        
        client.refresh_token = refresh_token
        await this.clientEntity.save(client)

        return { access_token: access_token, refresh_token: refresh_token }
    }

    async logautuser(id){
        
            const user = await this.userEntity.findOne({where:{id: Number(id)}})
            if(!user){throw new NotFoundException('user not found')}
            user.refresh_token = null
            await this.userEntity.save(user)
            return {message: `id: ${id} logauted`}
        
    }

    async logautseller(id){
        
            const user = await this.sellerEntity.findOne({where:{id: Number(id)}})
            if(!user){throw new NotFoundException('user not found')}
            user.refresh_token = null
            await this.sellerEntity.save(user)
            
            return {message: `id: ${id} logauted`}
        
    }

    async logautdeliveryMan(id){
        
            const user = await this.manEntity.findOne({where:{id: Number(id)}})
            if(!user){throw new NotFoundException('user not found')}
            user.refresh_token = null
            await this.manEntity.save(user)
            
            return {message: `id: ${id} logauted`}
        
    }

    async logautclient(id){
        
            const user = await this.clientEntity.findOne({where:{id: Number(id)}})
            if(!user){throw new NotFoundException('user not found')}
            user.refresh_token = null
            await this.clientEntity.save(user)
            
            return {message: `id:  ${id} logauted`}
        
    }
}
