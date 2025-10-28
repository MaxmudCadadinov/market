import { Module } from '@nestjs/common';
import { LoginService } from './login.service';
import { LoginController } from './login.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/user/user.entity';
import { Seller } from 'src/seller/seller.entity';
import { Delivery_man } from 'src/delivery_man/delivery_man.entity';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from 'src/Guards/jwt.strategy';
import { Client } from 'src/clients/clients.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Seller, Delivery_man, Client]),
  PassportModule.register({defaultStrategy:"jwt"}),
  JwtModule.register({
    secret: process.env.JWT_SECRET ?? 'default_secret',
    signOptions: { expiresIn: '1d' },
  }),],
  controllers: [LoginController],
  providers: [LoginService,JwtStrategy],
  exports: [LoginService, JwtModule, PassportModule],
})
export class LoginModule { }
