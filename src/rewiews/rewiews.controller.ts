import { Controller } from '@nestjs/common';
import { RewiewsService } from './rewiews.service';

@Controller('rewiews')
export class RewiewsController {
  constructor(private readonly rewiewsService: RewiewsService) {}
}
