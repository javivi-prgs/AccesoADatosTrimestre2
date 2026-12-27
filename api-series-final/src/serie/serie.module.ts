import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SerieController } from './serie.controller.js';
import { SerieService } from './serie.service.js';
import { SerieSchema } from './schemas/serie.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: 'Serie',
        schema: SerieSchema,
        collection: 'series2026',
      },
    ]),
  ],
  controllers: [SerieController],
  providers: [SerieService],
})
export class SerieModule {}
