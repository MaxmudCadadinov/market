import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { CreateUserDto, UpdateUserDto } from './userDTO';
import { Job } from 'src/job/job.entity';
import { Repository } from 'typeorm';
import { Permission } from 'src/permissions/permissions.entity';
import { DeletedStatus } from 'src/enums';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private readonly userEntity: Repository<User>,
        @InjectRepository(Job)
        private readonly jobEntity: Repository<Job>,
        @InjectRepository(Permission)
        private readonly permissionEntity: Repository<Permission>
    ) { }


    async create(dto: CreateUserDto) {

        const job = await this.jobEntity.findOne({ where: { id: dto.job_id } })
        if (!job) { throw new NotFoundException("job not") }
        const permission = await this.permissionEntity.findOne({ where: { id: dto.permission_id } })
        if (!permission) { throw new NotFoundException("permission not") }

        const new_user = await this.userEntity.create({
            name: dto.name,
            password: dto.password,
            phone: dto.phone,
            job: job,
            permission: permission
        })
        return await this.userEntity.save(new_user)
    }

    async all_users() {
        return await this.userEntity.find({ where: { deleted_status: DeletedStatus.NOT_DELETED }, relations: ['permission', 'job'] })
    }

    async get_by_id(id) {
        const user = await this.userEntity.findOne({ where: { id: Number(id), deleted_status: DeletedStatus.NOT_DELETED }, relations: ['permission', 'job'] })
        if (!user) { throw new NotFoundException('user not found') }
        return user
    }

    async update(updated_user, dto: UpdateUserDto) {
        const user = await this.userEntity.findOne({ where: { id: Number(updated_user), deleted_status: DeletedStatus.NOT_DELETED } })
        if (!user) { throw new NotFoundException('user not') }


        const job = await this.jobEntity.findOne({ where: { id: dto.job_id } })
        if (!job) { throw new NotFoundException('job not') }
        const permission = await this.permissionEntity.findOne({ where: { id: dto.permission_id } })
        if (!permission) { throw new NotFoundException('permission not') }
        if (dto.name) { user.name = dto.name }
        if (dto.job_id) {
            user.job = job
        }
        if (dto.permission_id) {
            user.permission = permission
        }
        if (dto.phone) { user.phone = dto.phone }
        user.update = new Date()
        return await this.userEntity.save(user)
    }

    async delete(id) {
        const d_user = await this.userEntity.findOne({ where: { id: Number(id), deleted_status: DeletedStatus.NOT_DELETED } })
        if (!d_user) { throw new NotFoundException('deleted_user not') }
        d_user.deleted_date = new Date()
        d_user.deleted_status = DeletedStatus.DELETED
        await this.userEntity.save(d_user)
        return { message: 'user deleted' }
    }

    async get_me(id) {
        const user = await this.userEntity.findOne({ where: { id: Number(id), deleted_status: DeletedStatus.NOT_DELETED } })
        if (!user) { throw new NotFoundException('deleted_user not') }

        return user
    }

    async update_me(id, dto: UpdateUserDto){
        const user = await this.userEntity.findOne({ where: { id: Number(id), deleted_status: DeletedStatus.NOT_DELETED } })
        if (!user) { throw new NotFoundException('deleted_user not') }

        if(dto.name){
            user.name = dto.name
        }
        if(dto.password){
            user.password = dto.password
        }
        if(dto.phone){
            user.phone = dto.phone
        }
        return await this.userEntity.save(user)
    }
}
