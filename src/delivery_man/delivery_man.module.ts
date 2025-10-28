import { Module } from '@nestjs/common';
import { DeliveryManService } from './delivery_man.service';
import { DeliveryManController } from './delivery_man.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Delivery_man } from './delivery_man.entity';
import { Permission } from 'src/permissions/permissions.entity';

@Module({
  controllers: [DeliveryManController],
  providers: [DeliveryManService],
  imports: [TypeOrmModule.forFeature([Delivery_man, Permission])]
})
export class DeliveryManModule {}
