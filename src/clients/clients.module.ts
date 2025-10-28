import { Module } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { ClientsController } from './clients.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Client } from './clients.entity';
import { Permission } from 'src/permissions/permissions.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Client, Permission])],
  controllers: [ClientsController],
  providers: [ClientsService],
})
export class ClientsModule {}
