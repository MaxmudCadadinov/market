import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { CreateClientDto, UpdateClientDto } from './ClientDto';
import { JwtAuthGuard } from 'src/Guards/jwt-auth.guard';
import { RolesGuard } from 'src/Guards/roles.guard';
import { Roles } from 'src/Guards/roles.decorator';

@Controller('clients')
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) { }

  
  @Post('/add_client')
  async create_client(@Body() dto: CreateClientDto) {
    return await this.clientsService.add_client(dto)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'moderator')
  @Get('/get_all_client')
  async get_all() {
    return await this.clientsService.all_clients()
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'moderator')
  @Get('/get_by_id/:id')
  async get_by_id(@Param('id', ParseIntPipe) id: number) {
    return await this.clientsService.get_by_id(id)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'moderator')
  @Patch('/update_client/:id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateClientDto) {
    return await this.clientsService.update_client(dto, id)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'moderator')
  @Delete('/delete_client/:id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return await this.clientsService.delete(id)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('client')
  @Get('/get_client_me')
  async get_me(@Req() req: Request) {
    const client = (req as any).user.user_id
    return await this.clientsService.get_me(client)
  }


}
