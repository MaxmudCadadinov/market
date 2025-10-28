import { Test, TestingModule } from '@nestjs/testing';
import { ClicController } from './clic.controller';
import { ClicService } from './clic.service';

describe('ClicController', () => {
  let controller: ClicController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ClicController],
      providers: [ClicService],
    }).compile();

    controller = module.get<ClicController>(ClicController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
