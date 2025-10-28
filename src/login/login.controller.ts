import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { LoginService } from './login.service';
import { LoginDTO } from './loginDTO';
import { JwtAuthGuard } from 'src/Guards/jwt-auth.guard';
import { RolesGuard } from 'src/Guards/roles.guard';
import { Roles } from 'src/Guards/roles.decorator';

@Controller('login')
export class LoginController {
  constructor(private readonly loginService: LoginService) { }

  @Post('/login_seller')
  async login_seller(@Body() dto: LoginDTO) {
    return await this.loginService.login_seller(dto)
  }

  @Post('/login_user')
  async login_user(@Body() dto: LoginDTO) {
    return await this.loginService.login_user(dto)
  }

  @Post('/login_deliveryMan')
  async login_man(@Body() dto: LoginDTO) {
    return await this.loginService.login_deliveryMan(dto)
  }

  @Post('/login_client')
  async login_client(@Body() dto: LoginDTO) {
    return await this.loginService.login_client(dto)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'moderator')
  @Post('/logaut_user')
  async logaut_user(@Req() req: Request) {
    const user = (req as any).user.user_id
    return await this.loginService.logautuser(user)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('client')
  @Post('logaut_client')
  async logaut_client(@Req() req: Request) {
    const user = (req as any).user.user_id
    return await this.loginService.logautclient(user)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('delivery_man')
  @Post('logaut_courier')
  async logaut_courier(@Req() req: Request) {
    const user = (req as any).user.user_id
    return await this.loginService.logautdeliveryMan(user)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('seller')
  @Post('logaut_seller')
  async logaut_seller(@Req() req: Request) {
    const user = (req as any).user.user_id
    return await this.loginService.logautseller(user)
  }
}
