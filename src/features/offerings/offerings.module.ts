import { Module } from '@nestjs/common';
import { OfferingsController } from './interfaces/http/offerings.controller';
import { OfferingsService } from './app/offerings.service';

@Module({
  controllers: [OfferingsController],
  providers: [OfferingsService],
  exports: [OfferingsService],
})
export class OfferingsModule {}
