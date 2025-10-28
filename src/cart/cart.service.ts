import { BadGatewayException, BadRequestException, Get, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Cart } from './cart.entity';
import { Repository } from 'typeorm';
import { CreateCartDto, CreateManyCartDto } from './cartDTO';
import { SellerProduct } from 'src/seller_products/products.entity';
import { Seller } from 'src/seller/seller.entity';
import { Client } from 'src/clients/clients.entity';

@Injectable()
export class CartService {
    constructor(
        @InjectRepository(Cart)
        private readonly cartEntity: Repository<Cart>,
        @InjectRepository(SellerProduct)
        private readonly productEntity: Repository<SellerProduct>,
        @InjectRepository(Client)
        private readonly clientEntity: Repository<Client>
    ) { }

    async add_cart(dto: CreateManyCartDto, client_id) {
        let cart_items: any = []
        const client = await this.clientEntity.findOne({ where: { id: Number(client_id) } })
        if (!client) { throw new NotFoundException('client not found') }
        
        for( let i of dto.items){
            const product = await this.productEntity.findOne({ where: { id: Number(i.productId) } })
            if (!product) { throw new NotFoundException('product not') }
            if (product.remainder < i.quantity) { throw new NotFoundException('remainder product <') }

            
            
            const new_cart = await this.cartEntity.create({
                product: product,
                client: client,
                quantity: Number(i.quantity),
               
            })
            const saved_cart = await this.cartEntity.save(new_cart)
            cart_items.push(saved_cart)
        }
        return await this.cartEntity.save(cart_items)
    }

    async update(dto: CreateCartDto, cart_id){
        const cart = await this.cartEntity.findOne({where:{id: cart_id}})
        if(!cart){throw new NotFoundException('cart not found')}

        if(dto.quantity > 0){
            cart.quantity = dto.quantity
        }else if(dto.quantity === 0){
            return await this.cartEntity.delete(cart.id)
        }
        return await this.cartEntity.save(cart)
        
    }
 

    async all_cart(client_id){
        const all_cart = await this.cartEntity.find({where:{client:{id: Number(client_id)} }})
        return all_cart
    }

    async cart_by_id(cart_id){
        const cart = await this.cartEntity.findOne({where:{id: Number(cart_id)}})
        return cart
    }

    async delete(id){
        const cart = await this.cartEntity.findOne({where:{id:Number(id)}})
        if(!cart){throw new NotFoundException('cart not found')}

        await this.cartEntity.delete(cart.id)
        return {message: 'cart deleted'}
    }

    async get_by_me(client_id){{
        const cart = await this.cartEntity.find({where:{client:{id: Number(client_id)}}})
        return cart
    }


}
}
