import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { CategoryProductService } from './category_product.service';
import { CreateCategoryProductDto, UpdateCategoryProductDto } from './categoryDTO';
import { JwtAuthGuard } from 'src/Guards/jwt-auth.guard';
import { Roles } from 'src/Guards/roles.decorator';
import { RolesGuard } from 'src/Guards/roles.guard';

@Controller('category-product')
export class CategoryProductController {
  constructor(private readonly categoryProductService: CategoryProductService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'moderator')
  @Post('/add_category')
  async add_category(@Body()dto:CreateCategoryProductDto, @Req() req: Request){
    const user = (req as any).user.user_id
    return await this.categoryProductService.add_category(dto, user)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'moderator')
  @Patch('/update_category/:id')
  async update(@Body()dto: UpdateCategoryProductDto, @Req() req: Request, @Param('id', ParseIntPipe) id: number){
    const user = (req as any).user.user_id
    return await this.categoryProductService.update(dto, user, id)
  }
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'moderator', 'client')
  @Get('/all_category')
  async all_category(@Req() req: Request){
    //console.log(req)
    console.log((req as any).user)
    return await this.categoryProductService.all_categores()
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'moderator')
  @Get('/get_by_id/:id')
  async get_by_id(@Param('id', ParseIntPipe) id: number){
    return await this.categoryProductService.get_by_id(id)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'moderator')
  @Delete('/delete_category/:id')
  async delete(@Param('id', ParseIntPipe) id: number){
    return await this.categoryProductService.delete(id)
  }
}
