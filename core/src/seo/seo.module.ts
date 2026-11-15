import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeoEntity } from '../entities/index.js';
import { SeoService } from './seo.service.js';
import { SeoController } from './seo.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([SeoEntity])],
  controllers: [SeoController],
  providers: [SeoService],
  exports: [SeoService],
})
export class SeoModule {}
