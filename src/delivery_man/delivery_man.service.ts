import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Delivery_man } from './delivery_man.entity';
import { Repository } from 'typeorm';
import { CreateDeliveryManDto, UpdateDeliveryManDto } from './delivery_manDTO';
import { DeletedStatus } from 'src/enums';
import { Permission } from 'src/permissions/permissions.entity';

@Injectable()
export class DeliveryManService {
    @InjectRepository(Delivery_man)
    private readonly man_entity: Repository<Delivery_man>
    @InjectRepository(Permission)
    private readonly permissionEntity: Repository<Permission>

    async add(dto: CreateDeliveryManDto) {
        const permission = await this.permissionEntity.findOne({ where: { id: 2 } })
        if (!permission) { throw new NotFoundException('permission not found') }
        const new_man = await this.man_entity.create({
            name: dto.name,
            password: dto.password,
            permission: permission,
            phone: dto.phone
        })
        return await this.man_entity.save(new_man)
    }

    async all() {
        const [all_mans, total] = await this.man_entity.findAndCount({ where: { Deleted_status: DeletedStatus.NOT_DELETED } })
        return { all_mans, total }
    }

    async get_by_id(id) {
        const man = await this.man_entity.findOne({ where: { id: Number(id), Deleted_status: DeletedStatus.NOT_DELETED } })
        return man
    }

    async update(id, dto: UpdateDeliveryManDto) {
        const man = await this.man_entity.findOne({ where: { id: Number(id), Deleted_status: DeletedStatus.NOT_DELETED } })
        if (!man) { throw new NotFoundException() }
        if (dto.name) { man.name = dto.name }
    }

    async delete(id) {
        const man = await this.man_entity.findOne({ where: { id: Number(id), Deleted_status: DeletedStatus.NOT_DELETED } })
        if (!man) { throw new NotFoundException() }

        man.Deleted_status = DeletedStatus.DELETED
        await this.man_entity.save(man)
    }

    async get_me(id) {
        const courer = await this.man_entity.findOne({ where: { id: Number(id), Deleted_status: DeletedStatus.NOT_DELETED } })
        if (!courer) { throw new NotFoundException() }

        return courer
    }

    async update_me(id, dto: UpdateDeliveryManDto) {
        const courier = await this.man_entity.findOne({ where: { id: Number(id) } })
        if (!courier) { throw new NotFoundException() }

        if (dto.name) { courier.name = dto.name }
        if (dto.password) { courier.password = dto.password }
        return await this.man_entity.save(courier)

    }

    async delete_me(id) {
        const courier = await this.man_entity.findOne({ where: { id: Number(id) } })
        if (!courier) { throw new NotFoundException() }


    }

}
