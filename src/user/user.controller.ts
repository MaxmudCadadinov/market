import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto, UpdateUserDto } from './userDTO';
import { JwtAuthGuard } from 'src/Guards/jwt-auth.guard';
import { Roles } from 'src/Guards/roles.decorator';
import { RolesGuard } from 'src/Guards/roles.guard';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Post('/add_user')
  async add_user(@Body() dto: CreateUserDto) {

    return await this.userService.create(dto)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'user')
  @Get('/all_users')
  async all_users() {
    return await this.userService.all_users()
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'user')
  @Get('/user_by_id/:id')
  async user_by_id(@Param('id', ParseIntPipe) id: number) {
    return await this.userService.get_by_id(id)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'user')
  @Patch('/update_user/:id')
  async update_user(@Param('id', ParseIntPipe) id: number, dto: UpdateUserDto, @Req() req: Request) {
    const user = (req as any).user.user_id
    return await this.userService.update(id, dto)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'user')
  @Delete('/delete_user/:id')
  async delete_user(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    const user = (req as any).user.user_id
    return await this.userService.delete(id)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('user')
  @Get('/get_user_me')
  async get_me(@Req() req: Request) {
    const user = (req as any).user.user_id
    return await this.userService.get_me(user)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('user')
  @Patch('/update_user_me')
  async update_me(@Req() req: Request, dto: UpdateUserDto) {
    const user = (req as any).user.user_id
    return await this.userService.update_me(user, dto)
  }

}
