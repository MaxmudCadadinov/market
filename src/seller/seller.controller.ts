import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Req } from '@nestjs/common';
import { SellerService } from './seller.service';
import { CreateSellerDto, UpdateSellerDto } from './sellerDto/SellerDTO';



@Controller('seller')
export class SellerController {
  constructor(private readonly sellerService: SellerService) { }


  @Post('/add_seller')
  async add_seller(@Body()dto: CreateSellerDto, @Req() req: Request) {
    return await this.sellerService.create(dto)
  }

  @Get('get_all')
  async get_all(@Req() req) {
    console.log(

      {
      method: req.method,
      url: req.originalUrl,
      headers: req.headers,
      query: req.query,
      params: req.params,
      body: req.body,
    }
    )
    return await this.sellerService.findAll()
  }

  @Get('get_by_id/:id')
  async get_one(@Param('id', ParseIntPipe) id: number){
    return await this.sellerService.findOne(id)
  }

  @Delete('delete_seller/:id')
  async delete_seller(@Param('id', ParseIntPipe) id: number){
    return await this.sellerService.delete(id)
  }

  @Get('/get_seller_me')
  async get_me(@Req()req: Request){
    const seller = (req as any ).user.user_id

    return await this.sellerService.get_me(seller)
  }

  @Patch('/update_seller_me')
  async update_me(@Req()req: Request, dto: UpdateSellerDto){
    const seller = (req as any ).user.user_id

    return await this.sellerService.update_me(seller, dto)
  }
}
