import { Controller } from '@nestjs/common';
import { ClicService } from './clic.service';

@Controller('clic')
export class ClicController {
  constructor(private readonly clicService: ClicService) {}
}
