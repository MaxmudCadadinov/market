import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seller } from './seller.entity';
import { Repository } from 'typeorm';
import { CreateSellerDto, UpdateSellerDto } from './sellerDto/SellerDTO';
import { User } from 'src/user/user.entity';
import { DeletedStatus } from 'src/enums';
import { Permission } from 'src/permissions/permissions.entity';

@Injectable()
export class SellerService {
    constructor(
        @InjectRepository(Seller)
        private readonly sellerEntity: Repository<Seller>,
        @InjectRepository(User)
        private readonly userEntity: Repository<User>,
        @InjectRepository(Permission)
        private readonly permissionEntity: Repository<Permission>
    ) { }

    async create(dto: CreateSellerDto): Promise<Seller> {

        const permission = await this.permissionEntity.findOne({where:{id: 1}})
        if(!permission){throw new NotFoundException('permission not fouund')}


        const seller = this.sellerEntity.create({
            name: dto.name,
            phone: dto.phone,
            password: dto.password,
            seller_comission: dto.seller_comission,
            permission: permission
        })
        return this.sellerEntity.save(seller);
    }

    async findAll(): Promise<Seller[]> {
        return this.sellerEntity.find({
            where: { deleted_status: DeletedStatus.NOT_DELETED },
        });
    }

    async findOne(id: number): Promise<Seller> {
        const seller = await this.sellerEntity.findOne({ where: { id } });
        if (!seller) throw new NotFoundException('Seller not found');
        return seller;
    }

      async update(id, dto: UpdateSellerDto, updated_user){
        const seller = await this.sellerEntity.findOne({where:{id: Number(id)}})
        if(!seller){throw new NotFoundException('Seller not found')}

        if(dto.name){seller.name = dto.name}
        if(dto.phone){seller.phone = dto.phone}
        if(dto.seller_comission){seller.seller_comission = dto.seller_comission}
        seller.updated_user = {id: Number(updated_user)} as User
        seller.update = new Date()
      }

    async delete(id){
        const seller =  await this.sellerEntity.findOne({where:{id: Number(id)}})
        if(!seller){throw new NotFoundException('seller not found')}

        seller.deleted_status = DeletedStatus.DELETED
        seller.deleted_date = new Date()
        await this.sellerEntity.save(seller)
        return {message: 'seller deleted'}
    }

    async get_me(id){
        const seller =  await this.sellerEntity.findOne({where:{id: Number(id)}})
        if(!seller){throw new NotFoundException('seller not found')}

        return seller
    }

    async update_me(id, dto: UpdateSellerDto){
        const seller =  await this.sellerEntity.findOne({where:{id: Number(id)}})
        if(!seller){throw new NotFoundException('seller not found')}


        if(dto.name){seller.name = dto.name}
        if(dto.password){seller.password = dto.password}
        if(dto.phone){seller.phone = dto.phone}

        return await this.sellerEntity.save(seller)
    }

    
}
