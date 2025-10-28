import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CategoryProduct } from './category.entity';
import { Repository } from 'typeorm';
import { CreateCategoryProductDto, UpdateCategoryProductDto } from './categoryDTO';
import { User } from 'src/user/user.entity';
import { DeletedStatus } from 'src/enums';

@Injectable()
export class CategoryProductService {
    constructor(
        @InjectRepository(CategoryProduct)
        private readonly categoryEntity: Repository<CategoryProduct>,
        @InjectRepository(User)
        private readonly userEntity: Repository<User>
    ) { }

    async add_category(dto: CreateCategoryProductDto, created_user) {
        const user = await this.userEntity.findOne({ where: { id: Number(created_user) } })
        if (!user) { throw new NotFoundException() }

        const new_category = await this.categoryEntity.create({
            name: dto.category_product,
            created_user: user
        })
        return await this.categoryEntity.save(new_category)
    }

    async update(dto: UpdateCategoryProductDto, updated_user, category_id) {
        const user = await this.userEntity.findOne({ where: { id: Number(updated_user) } })
        if (!user) { throw new NotFoundException() }

        const category = await this.categoryEntity.findOne({ where: { id: Number(category_id) } })
        if (!category) { throw new NotFoundException('category not found') }

        if (dto.category_product) { category.name = dto.category_product }

        return await this.categoryEntity.save(category)
    }

    async all_categores() {
        const categoryes = await this.categoryEntity.find({where:{deleted_status: DeletedStatus.NOT_DELETED}})
        return categoryes
    }

    async get_by_id(id) {
        const category = await this.categoryEntity.findOne({ where: { id: Number(id), deleted_status: DeletedStatus.NOT_DELETED } })
        if (!category) { throw new NotFoundException('category not found') }

        return category
    }

    async delete(id) {
        const category = await this.categoryEntity.findOne({ where: { id: Number(id) } })
        if (!category) { throw new NotFoundException('category not found') }

        category.deleted_status = DeletedStatus.DELETED
        category.deleted_date = new Date()

        await this.categoryEntity.save(category)
        return {message: 'category deleted'}
    }
}
