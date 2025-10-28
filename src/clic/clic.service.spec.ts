import { Test, TestingModule } from '@nestjs/testing';
import { ClicService } from './clic.service';

describe('ClicService', () => {
  let service: ClicService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ClicService],
    }).compile();

    service = module.get<ClicService>(ClicService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
