import { Module } from '@nestjs/common';
import { ClicService } from './clic.service';
import { ClicController } from './clic.controller';

@Module({
  controllers: [ClicController],
  providers: [ClicService],
  exports: [ClicService]
})
export class ClicModule {}
