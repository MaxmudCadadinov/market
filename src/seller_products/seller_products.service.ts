import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SellerProduct } from './products.entity';
import { Repository } from 'typeorm';
import { CreateSellerProductDto, UpdateSellerProductDto } from './seller_productDTO';
import { Seller } from 'src/seller/seller.entity';
import { CategoryProduct } from 'src/category_product/category.entity';
import { DeletedStatus } from 'src/enums';

@Injectable()
export class SellerProductsService {

    constructor(
        @InjectRepository(SellerProduct)
        private readonly productEntity: Repository<SellerProduct>,
        @InjectRepository(Seller)
        private readonly sellerEntity: Repository<Seller>,
        @InjectRepository(CategoryProduct)
        private readonly categoryEntity: Repository<CategoryProduct>
    ) { }

    async create(dto: CreateSellerProductDto, seller_id) {

        const seller = await this.sellerEntity.findOne({ where: { id: Number(seller_id) } })
        if (!seller) { throw new NotFoundException() }

        const category = await this.categoryEntity.findOne({ where: { id: Number(dto.category_id) } })
        if (!category) { throw new NotFoundException("category not found") }

        const new_product = await this.productEntity.create({
            product_name: dto.product_name,
            remainder: dto.remainder,
            product_price: dto.product_price,
            seller: seller,
            category: category,
            article: `PRD-${Date.now()}`
        })
        return await this.productEntity.save(new_product)
    }

    async update(id, dto: UpdateSellerProductDto, seller_id) {

        const product = await this.productEntity.findOne({ where: { id: Number(id), seller: { id: Number(seller_id) } } })
        console.log(dto.product_name);
        if (!product) { throw new NotFoundException("product not found") }

        if (dto.category_id) {
            const category = await this.categoryEntity.findOne({ where: { id: Number(dto.category_id) } })
            if (!category) { throw new NotFoundException("category not found") }
            product.category = category
        }
        if (dto.product_name) { product.product_name = dto.product_name }
        if (dto.remainder) { product.remainder = Number(dto.remainder) }
        if (dto.product_price) { product.product_price = Number(dto.product_price) }
        if (dto.product_reviews) { product.product_reviews = dto.product_reviews }
        product.updated = new Date()
        return await this.productEntity.save(product)

    }

    async get_all_products(seller_id) {
        const seller = await this.sellerEntity.findOne({ where: { id: Number(seller_id) } })
        if (!seller) { throw new NotFoundException() }
        const products = await this.productEntity.find({ where: { seller: { id: Number(seller_id) }, deletedStatus: DeletedStatus.NOT_DELETED } })
        return products
    }

    async get_by_id(id, seller_id) {
        const product = await this.productEntity.findOne({ where: { id: Number(id), seller: { id: Number(seller_id) }, deletedStatus: DeletedStatus.NOT_DELETED } })
        if (!product) { throw new NotFoundException('product not found') }

        return product
    }

    async delete(id, seller_id) {
        const product = await this.productEntity.findOne({ where: { id: Number(id), seller:{id: Number(seller_id)}, deletedStatus: DeletedStatus.NOT_DELETED } })
        if (!product) { throw new NotFoundException('product not found') }

        product.deletedStatus = DeletedStatus.DELETED
        product.deleted_date = new Date()
        await this.productEntity.save(product)


        return { message: 'product deleted' }
    }
}
