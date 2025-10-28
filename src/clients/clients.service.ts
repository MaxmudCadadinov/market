import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Client } from './clients.entity';
import { Repository } from 'typeorm';
import { CreateClientDto, UpdateClientDto } from './ClientDto';
import { DeletedStatus } from 'src/enums';
import { Permission } from 'src/permissions/permissions.entity';

@Injectable()
export class ClientsService {
    constructor(
        @InjectRepository(Client)
        private readonly clientEntity: Repository<Client>,
        @InjectRepository(Permission)
        private readonly permissionEntity: Repository<Permission>
    ) { }

    async add_client(dto: CreateClientDto) {
        const permission = await this.permissionEntity.findOne({where:{id: 5}})
        if(!permission){throw new NotFoundException('permission not found')}
        const new_client = await this.clientEntity.create({
            name: dto.name,
            password: dto.password,
            phone: dto.phone,
            permission: permission
        })
        return await this.clientEntity.save(new_client)
    }

    async update_client(dto: UpdateClientDto, client_id) {
        const client = await this.clientEntity.findOne({ where: { id: Number(client_id) } })
        if (!client) { throw new NotFoundException('client not found') }

        if (dto.name) { client.name = dto.name }
        if (dto.phone) { client.phone = dto.phone }
        client.created = new Date()
        return await this.clientEntity.save(client)
    }

    async all_clients() {
        return await this.clientEntity.find({ where: { deleted_status: DeletedStatus.NOT_DELETED } })
    }

    async get_by_id(id) {
        const client = await this.clientEntity.findOne({ where: { id: Number(id) } })
        if (!client) { throw new NotFoundException('client not found') }
        return client
    }

    async delete(id) {
        const client = await this.clientEntity.findOne({ where: { id: Number(id) } })
        if (!client) { throw new NotFoundException('client not found') }

        client.deleted_status = DeletedStatus.DELETED
        client.deleted_date = new Date()
        await this.clientEntity.save(client)

        return { message: 'client deleted' }
    }

    async get_me(id){
        const client = await this.clientEntity.findOne({where:{id: Number(id)}})
        if (!client) { throw new NotFoundException('client not found') }
        return client

    }

    async update_me(id, dto: UpdateClientDto){
        const client = await this.clientEntity.findOne({where:{id: Number(id)}})
        if (!client) { throw new NotFoundException('client not found') }
        
        if(dto.name){
            client.name = dto.name
        }
        if(dto.password){
            client.password = dto.password
        }
        if(dto.phone){
            client.phone = dto.phone
        }
        return await this.clientEntity.save(client)
        
    }

}
