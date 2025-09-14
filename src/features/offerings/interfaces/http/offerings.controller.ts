import { Controller } from '@nestjs/common';
import { OfferingsService } from '../../app/offerings.service';
// import { PaginationDto } from '../../../../shared/dto/pagination.dto';

@Controller('offerings')
export class OfferingsController {
  constructor(private readonly offeringsService: OfferingsService) {}
}
